import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen, ArrowUpDown, UserCheck, Sparkles, RefreshCw, Bookmark } from 'lucide-react';
import { ReadingRecord } from '../types';
import { RecordCard } from './RecordCard';

interface RecordListProps {
  records: ReadingRecord[];
  onViewDetail: (record: ReadingRecord) => void;
  isTeacherMode?: boolean;
  onDeleteRecord?: (id: string) => void;
  initialSearchName?: string;
}

export const RecordList: React.FC<RecordListProps> = ({
  records,
  onViewDetail,
  isTeacherMode = false,
  onDeleteRecord,
  initialSearchName = ''
}) => {
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchName);
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');
  const [classFilter, setClassFilter] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'rating'>('newest');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredRecords = useMemo(() => {
    return records
      .filter((r) => {
        const query = searchQuery.trim().toLowerCase();
        if (query) {
          const matchTitle = r.bookTitle.toLowerCase().includes(query);
          const matchAuthor = r.author.toLowerCase().includes(query);
          const matchStudent = r.studentName.toLowerCase().includes(query);
          const matchPublisher = (r.publisher || '').toLowerCase().includes(query);
          if (!matchTitle && !matchAuthor && !matchStudent && !matchPublisher) {
            return false;
          }
        }

        if (gradeFilter !== 'all' && r.grade !== gradeFilter) return false;
        if (classFilter !== 'all' && r.classNum !== classFilter) return false;
        if (selectedCategory !== 'all' && r.category !== selectedCategory) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        } else if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else {
          return (b.rating || 5) - (a.rating || 5);
        }
      });
  }, [records, searchQuery, gradeFilter, classFilter, sortBy, selectedCategory]);

  const categories = useMemo(() => {
    const set = new Set<string>(['소설/문학', '인문/역사', '과학/환경', '청소년/교양', '동화/그림책', '자기계발']);
    records.forEach(r => {
      if (r.category) set.add(r.category);
    });
    return Array.from(set);
  }, [records]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Bookstore Control Panel */}
      <div className="bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-md space-y-4">
        {/* Bookstore Category Ribbon Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#EADFCB]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600 fill-amber-400" />
            <h3 className="text-base font-black text-slate-900 font-serif">
              YES24 · 알라딘 감성 우리반 통합 도서 서재
            </h3>
          </div>
          <span className="text-xs text-amber-800 bg-amber-100 font-bold px-2.5 py-1 rounded-md border border-amber-200">
            총 {records.length} 권의 독서 서평 수록
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Online Bookstore Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-amber-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="도서명, 저자, 서평 작성 학생 이름으로 통합 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-amber-300 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 focus:outline-none shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-800 bg-amber-200 rounded-full w-5 h-5 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filters & Sorting */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {/* Grade filter */}
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            >
              <option value="all">전체 학년</option>
              {[1, 2, 3, 4, 5, 6].map(g => (
                <option key={g} value={g}>{g}학년</option>
              ))}
            </select>

            {/* Class filter */}
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            >
              <option value="all">전체 반</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(c => (
                <option key={c} value={c}>{c}반</option>
              ))}
            </select>

            {/* Sort order */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 bg-[#102A54] border border-blue-900 text-amber-300 rounded-xl text-xs font-black focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-sm"
            >
              <option value="newest">최신 등록 서평순 ⬇</option>
              <option value="oldest">오래된 서평순 ⬆</option>
              <option value="rating">독자 평점 높은순 ⭐</option>
            </select>
          </div>
        </div>

        {/* Category Pills (Bookstore Genre Tabs) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 text-xs">
          <span className="text-slate-500 font-bold text-[11px] shrink-0 mr-1">분야별:</span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-slate-950 border border-amber-600 shadow-sm'
                : 'bg-white text-slate-700 border border-[#DCD0B9] hover:bg-amber-100/50'
            }`}
          >
            전체 분야 ({records.length})
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 border border-amber-600 shadow-sm'
                  : 'bg-white text-slate-700 border border-[#DCD0B9] hover:bg-amber-100/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results summary bar */}
        <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-[#EADFCB]">
          <span>
            검색 결과: <strong className="text-amber-900 font-black">{filteredRecords.length}개</strong>의 감상평 등록됨
          </span>
          {(searchQuery || gradeFilter !== 'all' || classFilter !== 'all' || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setGradeFilter('all');
                setClassFilter('all');
                setSelectedCategory('all');
              }}
              className="text-[#0F2B5C] font-bold hover:underline flex items-center gap-1 bg-amber-200/60 px-2 py-0.5 rounded border border-amber-300"
            >
              <RefreshCw className="w-3 h-3" />
              <span>검색 필터 초기화</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Records */}
      {filteredRecords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRecords.map((record) => (
            <RecordCard
              key={record.id}
              record={record}
              onViewDetail={onViewDetail}
              isTeacherMode={isTeacherMode}
              onDeleteRecord={onDeleteRecord}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#FFFDF9] rounded-2xl p-12 border-2 border-[#EADFCB] text-center space-y-3 shadow-sm">
          <BookOpen className="w-12 h-12 text-amber-400 mx-auto" />
          <h3 className="text-base font-black text-slate-900 font-serif">
            조건에 부합하는 도서 독서록이 없습니다
          </h3>
          <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
            검색어나 통합 분류 필터를 변경해 보세요. 직접 첫 번째 서평을 작성해보시는 것은 어떨까요?
          </p>
        </div>
      )}
    </div>
  );
};

