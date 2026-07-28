import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen, Users, Award, Download, Trash2, ShieldCheck, Filter, Search,
  Eye, Lock, KeyRound, Check, FileSpreadsheet, BarChart2, Star, Sparkles, Bookmark
} from 'lucide-react';
import { ReadingRecord } from '../types';
import { exportRecordsToCSV, setTeacherPassword } from '../utils/storage';
import { RecordCard } from './RecordCard';

interface TeacherDashboardProps {
  records: ReadingRecord[];
  onViewDetail: (record: ReadingRecord) => void;
  onDeleteRecord: (id: string) => void;
  onLockTeacherMode: () => void;
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  records,
  onViewDetail,
  onDeleteRecord,
  onLockTeacherMode,
  onShowToast
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [selectedClass, setSelectedClass] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');

  // Password change state
  const [isChangingPassword, setIsChangingPassword] = useState<boolean>(false);
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  // 1. KPI Stats Calculation
  const stats = useMemo(() => {
    const totalBooks = records.length;

    // Unique students
    const uniqueStudents = new Set(records.map(r => `${r.grade}-${r.classNum}-${r.studentName}`));
    const studentCount = uniqueStudents.size;

    // Top Class
    const classCounts: { [key: string]: number } = {};
    records.forEach(r => {
      const key = `${r.grade}학년 ${r.classNum}반`;
      classCounts[key] = (classCounts[key] || 0) + 1;
    });

    let topClass = '데이터 없음';
    let maxCount = 0;
    Object.entries(classCounts).forEach(([cls, cnt]) => {
      if (cnt > maxCount) {
        maxCount = cnt;
        topClass = cls;
      }
    });

    // Average rating
    const sumRating = records.reduce((acc, curr) => acc + (curr.rating || 5), 0);
    const avgRating = totalBooks > 0 ? (sumRating / totalBooks).toFixed(1) : '5.0';

    return { totalBooks, studentCount, topClass, maxCount, avgRating };
  }, [records]);

  // 2. Filtered records
  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      if (selectedGrade !== 'all' && r.grade !== selectedGrade) return false;
      if (selectedClass !== 'all' && r.classNum !== selectedClass) return false;

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matchTitle = r.bookTitle.toLowerCase().includes(q);
        const matchAuthor = r.author.toLowerCase().includes(q);
        const matchStudent = r.studentName.toLowerCase().includes(q);
        if (!matchTitle && !matchAuthor && !matchStudent) return false;
      }
      return true;
    });
  }, [records, selectedGrade, selectedClass, searchQuery]);

  // Handle password update
  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword.trim()) {
      onShowToast('새 비밀번호를 입력해 주세요.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('비밀번호가 일치하지 않습니다.', 'error');
      return;
    }
    setTeacherPassword(newPassword.trim());
    onShowToast('교사 비밀번호가 성공적으로 변경되었습니다.', 'success');
    setIsChangingPassword(false);
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-8">
      {/* Top Banner / Mode Header */}
      <div className="bg-[#0F2B5C] text-white rounded-2xl p-6 shadow-xl border-2 border-amber-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl font-black shadow-md border border-amber-300">
            <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                교사 전용 서재 관제
              </span>
              <h2 className="text-xl font-black font-serif text-white">학급 독서 통합 대시보드</h2>
            </div>
            <p className="text-xs text-blue-200 mt-1">
              학생별 독서 현황을 열람하고 완독 통계를 엑셀(CSV) 문서로 내보낼 수 있습니다.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => exportRecordsToCSV(records)}
            className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-1.5 border border-amber-300"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>엑셀(CSV) 내보내기</span>
          </button>

          <button
            onClick={() => setIsChangingPassword(!isChangingPassword)}
            className="px-3.5 py-2 bg-[#081B3D] hover:bg-blue-900 text-blue-200 rounded-xl text-xs font-bold border border-blue-800 transition-all flex items-center gap-1.5"
          >
            <KeyRound className="w-4 h-4 text-amber-300" />
            <span>비밀번호 변경</span>
          </button>

          <button
            onClick={onLockTeacherMode}
            className="px-3.5 py-2 bg-rose-950 hover:bg-rose-900 text-rose-200 border border-rose-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Lock className="w-4 h-4" />
            <span>잠금</span>
          </button>
        </div>
      </div>

      {/* Change Password Form Drawer */}
      {isChangingPassword && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-amber-400 shadow-md"
        >
          <h3 className="text-sm font-black text-slate-900 mb-3 flex items-center gap-2 font-serif">
            <KeyRound className="w-4 h-4 text-amber-600" />
            교사 관리자 비밀번호 변경
          </h3>
          <form onSubmit={handleUpdatePassword} className="flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                새 비밀번호
              </label>
              <input
                type="password"
                placeholder="새 비밀번호 입력"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-lg text-xs font-bold"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                비밀번호 확인
              </label>
              <input
                type="password"
                placeholder="새 비밀번호 재입력"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-lg text-xs font-bold"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 rounded-lg text-xs font-black"
              >
                저장하기
              </button>
              <button
                type="button"
                onClick={() => setIsChangingPassword(false)}
                className="px-3 py-2 bg-slate-200 text-slate-800 rounded-lg text-xs font-bold"
              >
                취소
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Statistical Metric Cards (Bookstore Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-600">
              총 누적 독서 완독 권수
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-1 font-serif">
              {stats.totalBooks} <span className="text-sm font-normal text-slate-600">권</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-100 text-amber-900 rounded-2xl border border-amber-300">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-600">
              참여 학생 독자 수
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-1 font-serif">
              {stats.studentCount} <span className="text-sm font-normal text-slate-600">명</span>
            </h3>
          </div>
          <div className="p-3 bg-blue-100 text-blue-900 rounded-2xl border border-blue-200">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-600">
              최다 독서 완독 학급
            </span>
            <h3 className="text-lg font-black text-slate-900 mt-1 truncate max-w-[140px] font-serif">
              {stats.topClass}
            </h3>
          </div>
          <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl border border-amber-500 shadow-sm">
            <Award className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-600">
              평균 독자 만족 별점
            </span>
            <h3 className="text-2xl font-black text-amber-800 mt-1 flex items-center gap-1 font-serif">
              {stats.avgRating} <span className="text-xs font-normal text-slate-500">/ 5.0</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-100 text-amber-900 rounded-2xl border border-amber-300">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
          </div>
        </div>
      </div>

      {/* Student List & Management Section */}
      <div className="bg-[#FFFDF9] rounded-2xl p-6 border-2 border-[#EADFCB] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-3 border-b border-[#EADFCB]">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 font-serif">
            <BarChart2 className="w-5 h-5 text-[#0F2B5C]" />
            <span>학급 전체 독서 서평 목록 관리 ({filteredRecords.length}건)</span>
          </h3>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'table'
                  ? 'bg-[#0F2B5C] text-amber-300 shadow-sm'
                  : 'bg-white text-slate-700 border border-[#DCD0B9]'
              }`}
            >
              표 보기
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#0F2B5C] text-amber-300 shadow-sm'
                  : 'bg-white text-slate-700 border border-[#DCD0B9]'
              }`}
            >
              카드 보기
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-amber-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="학생 이름, 도서명, 저자 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="all">전체 학년</option>
              {[1, 2, 3, 4, 5, 6].map(g => (
                <option key={g} value={g}>{g}학년</option>
              ))}
            </select>

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="all">전체 반</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(c => (
                <option key={c} value={c}>{c}반</option>
              ))}
            </select>
          </div>
        </div>

        {/* Content rendering */}
        {viewMode === 'table' ? (
          <div className="overflow-x-auto border border-[#EADFCB] rounded-xl bg-white shadow-inner">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F7F2E7] text-slate-800 font-bold border-b border-[#EADFCB]">
                  <th className="p-3">작성일</th>
                  <th className="p-3">학년/반</th>
                  <th className="p-3">학생명</th>
                  <th className="p-3">도서명</th>
                  <th className="p-3">지은이</th>
                  <th className="p-3">독자 평점</th>
                  <th className="p-3 text-right">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EADFCB]">
                {filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-amber-50/50 transition-colors">
                    <td className="p-3 text-slate-500 font-mono whitespace-nowrap">{r.createdAt}</td>
                    <td className="p-3 font-bold text-slate-800 whitespace-nowrap">
                      {r.grade}학년 {r.classNum}반
                    </td>
                    <td className="p-3 font-extrabold text-[#0F2B5C] whitespace-nowrap">
                      {r.studentName}
                    </td>
                    <td className="p-3 font-bold text-slate-900 max-w-[200px] truncate font-serif">
                      『{r.bookTitle}』
                    </td>
                    <td className="p-3 text-slate-700 max-w-[120px] truncate">
                      {r.author}
                    </td>
                    <td className="p-3 text-amber-700 font-black whitespace-nowrap">
                      ⭐ {r.rating || 5}.0
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onViewDetail(r)}
                          className="px-2.5 py-1 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 rounded-lg text-[11px] font-bold"
                        >
                          서평 열람
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`'${r.studentName}' 학생의 '${r.bookTitle}' 독서 기록을 삭제하시겠습니까?`)) {
                              onDeleteRecord(r.id);
                            }
                          }}
                          className="p-1 text-rose-600 hover:bg-rose-100 rounded-lg border border-rose-200"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecords.map((r) => (
              <RecordCard
                key={r.id}
                record={r}
                onViewDetail={onViewDetail}
                isTeacherMode={true}
                onDeleteRecord={(id) => {
                  if (window.confirm(`'${r.studentName}' 학생의 '${r.bookTitle}' 독서 기록을 삭제하시겠습니까?`)) {
                    onDeleteRecord(id);
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

