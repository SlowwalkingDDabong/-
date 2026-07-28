import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookPlus, BookOpen, Trophy, ShieldCheck, Settings, RefreshCw,
  Sparkles, Compass, UserCheck
} from 'lucide-react';

import { ReadingRecord } from './types';
import {
  getStoredRecords, saveRecordToStorage, deleteRecordFromStorage,
  getGasUrl, fetchRecordsFromGas
} from './utils/storage';

import { Header } from './components/Header';
import { ReadingKingWidget } from './components/ReadingKingWidget';
import { BookCurationSection } from './components/BookCurationSection';
import { ReadingRecordForm } from './components/ReadingRecordForm';
import { RecordList } from './components/RecordList';
import { RecordDetailModal } from './components/RecordDetailModal';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { GasSetupModal } from './components/GasSetupModal';
import { Toast, ToastMessage } from './components/Toast';

export default function App() {
  const [records, setRecords] = useState<ReadingRecord[]>([]);
  const [currentTab, setCurrentTab] = useState<'student' | 'teacher'>('student');
  const [studentSubTab, setStudentSubTab] = useState<'curation' | 'form' | 'list'>('curation');

  // Book selection for auto-fill in form
  const [prefilledBook, setPrefilledBook] = useState<{
    title: string;
    author: string;
    publisher: string;
    category: string;
  } | null>(null);

  // Teacher Auth State
  const [isTeacherUnlocked, setIsTeacherUnlocked] = useState<boolean>(false);
  const [isTeacherAuthOpen, setIsTeacherAuthOpen] = useState<boolean>(false);

  // Modals & Modals State
  const [selectedRecord, setSelectedRecord] = useState<ReadingRecord | null>(null);
  const [isGasSetupOpen, setIsGasSetupOpen] = useState<boolean>(false);
  const [gasUrl, setGasUrlState] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [searchStudentName, setSearchStudentName] = useState<string>('');

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initial Data Load & Optional GAS Sync
  useEffect(() => {
    const loadedRecords = getStoredRecords();
    setRecords(loadedRecords);

    const savedGasUrl = getGasUrl();
    setGasUrlState(savedGasUrl);

    if (savedGasUrl && savedGasUrl.trim().startsWith('http')) {
      fetchRecordsFromGas(savedGasUrl).then((res) => {
        if (res.success && res.records) {
          setRecords(res.records);
          addToast('구글 시트의 최신 독서 서평 데이터를 동기화했습니다.', 'success');
        }
      });
    }
  }, []);

  // Sync from GAS on demand
  const handleSyncGasData = async () => {
    if (!gasUrl) return;
    const res = await fetchRecordsFromGas(gasUrl);
    if (res.success && res.records) {
      setRecords(res.records);
      addToast('구글 시트와 최신 동기화가 완료되었습니다.', 'success');
    }
  };

  // Mode Switcher Handler
  const handleTabChange = (tab: 'student' | 'teacher') => {
    if (tab === 'teacher' && !isTeacherUnlocked) {
      setIsTeacherAuthOpen(true);
      return;
    }
    setCurrentTab(tab);
  };

  // Teacher Authentication Success
  const handleTeacherUnlockSuccess = () => {
    setIsTeacherUnlocked(true);
    setIsTeacherAuthOpen(false);
    setCurrentTab('teacher');
    addToast('교사 대시보드 인증이 완료되었습니다.', 'success');
  };

  // Submit New Record
  const handleSubmitRecord = async (newRecord: ReadingRecord) => {
    setIsSubmitting(true);
    const result = await saveRecordToStorage(newRecord, gasUrl);
    setIsSubmitting(false);

    const updated = [newRecord, ...records];
    setRecords(updated);

    if (result.syncedWithGas) {
      addToast('독서 서평이 제출되어 구글 시트 및 학급 서재에 즉시 등록되었습니다! 📚', 'success');
    } else {
      addToast('독서 서평이 저장되었습니다. (로컬 서재) 📚', 'success');
    }

    // Switch to list tab to see submitted card
    setStudentSubTab('list');
    setPrefilledBook(null);
  };

  // Delete Record (Teacher action)
  const handleDeleteRecord = (id: string) => {
    const updated = deleteRecordFromStorage(id);
    setRecords(updated);
    if (selectedRecord && selectedRecord.id === id) {
      setSelectedRecord(null);
    }
    addToast('독서 서평이 삭제되었습니다.', 'info');
  };

  // Handle click on Reading King widget to filter by student
  const handleSelectKingStudent = (studentName: string) => {
    setSearchStudentName(studentName);
    setStudentSubTab('list');
  };

  // Handle selecting a book from curation section
  const handleSelectBookForReview = (book: { title: string; author: string; publisher: string; category: string }) => {
    setPrefilledBook(book);
    setStudentSubTab('form');
    addToast(`『${book.title}』 도서 정보가 서평 양식에 채워졌습니다!`, 'info');
  };

  return (
    <div className="min-h-screen bg-[#F8F4EC] text-[#2C2621] font-sans selection:bg-[#8C1D2A] selection:text-amber-100 flex flex-col">
      {/* Toast Feedback */}
      <Toast toasts={toasts} onDismiss={removeToast} />

      {/* Main Header */}
      <Header
        currentTab={currentTab}
        onTabChange={handleTabChange}
        isTeacherUnlocked={isTeacherUnlocked}
        onOpenGasSetup={() => setIsGasSetupOpen(true)}
        gasUrl={gasUrl}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {currentTab === 'student' ? (
          <div className="space-y-8">
            {/* Top Widget: 이달의 다독왕 🏆 */}
            <ReadingKingWidget
              records={records}
              onSelectStudent={handleSelectKingStudent}
            />

            {/* Student Navigation Sub-tabs - Bookstore Style */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DCCB] pb-4">
              <div className="flex bg-[#FFFDF8] p-1.5 rounded-2xl border-2 border-[#E5DCCB] shadow-sm flex-wrap gap-1">
                <button
                  onClick={() => setStudentSubTab('curation')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    studentSubTab === 'curation'
                      ? 'bg-[#8C1D2A] text-amber-200 shadow-md'
                      : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100/80'
                  }`}
                >
                  <Compass className="w-4 h-4 text-amber-300" />
                  <span>📚 추천 도서 문고 (Book Curation)</span>
                </button>

                <button
                  onClick={() => setStudentSubTab('form')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    studentSubTab === 'form'
                      ? 'bg-[#8C1D2A] text-amber-200 shadow-md'
                      : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100/80'
                  }`}
                >
                  <BookPlus className="w-4 h-4 text-amber-300" />
                  <span>✍️ 독서 서평 작성하기</span>
                </button>

                <button
                  onClick={() => setStudentSubTab('list')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    studentSubTab === 'list'
                      ? 'bg-[#8C1D2A] text-amber-200 shadow-md'
                      : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100/80'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-amber-300" />
                  <span>📖 우리반 학급 서재 ({records.length})</span>
                </button>
              </div>

              {/* Quick info tag */}
              <div className="hidden lg:flex items-center gap-1.5 text-xs text-amber-950 font-semibold bg-[#FAF5ED] border border-[#E5DCCB] px-3.5 py-2 rounded-xl">
                <Sparkles className="w-4 h-4 text-[#8C1D2A]" />
                <span>추천 도서를 탐색하고 내 생각과 소감을 기록해 보세요.</span>
              </div>
            </div>

            {/* Subtab Contents */}
            <AnimatePresence mode="wait">
              {studentSubTab === 'curation' && (
                <motion.div
                  key="curation-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <BookCurationSection onSelectBookForReview={handleSelectBookForReview} />
                </motion.div>
              )}

              {studentSubTab === 'form' && (
                <motion.div
                  key="form-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ReadingRecordForm
                    onSubmitRecord={handleSubmitRecord}
                    isSubmitting={isSubmitting}
                    prefilledBook={prefilledBook}
                  />
                </motion.div>
              )}

              {studentSubTab === 'list' && (
                <motion.div
                  key="list-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <RecordList
                    records={records}
                    onViewDetail={(rec) => setSelectedRecord(rec)}
                    isTeacherMode={false}
                    initialSearchName={searchStudentName}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* Teacher Dashboard View */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TeacherDashboard
              records={records}
              onViewDetail={(rec) => setSelectedRecord(rec)}
              onDeleteRecord={handleDeleteRecord}
              onLockTeacherMode={() => {
                setIsTeacherUnlocked(false);
                setCurrentTab('student');
                addToast('교사 대시보드가 잠겼습니다.', 'info');
              }}
              onShowToast={addToast}
            />
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t-2 border-[#E5DCCB] bg-[#FFFDF8] py-6 text-center text-xs text-stone-600 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#8C1D2A]" />
            <span className="font-black text-stone-900 font-serif">
              우리반 전자 독서기록장 · 온라인 문고
            </span>
            <span>· 학급 맞춤형 독서 활동 서재</span>
          </div>
          <p className="text-stone-500">
            Google Apps Script & React State 실시간 연동
          </p>
        </div>
      </footer>

      {/* Modals */}
      <RecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />

      <TeacherAuthModal
        isOpen={isTeacherAuthOpen}
        onClose={() => setIsTeacherAuthOpen(false)}
        onSuccess={handleTeacherUnlockSuccess}
      />

      <GasSetupModal
        isOpen={isGasSetupOpen}
        onClose={() => setIsGasSetupOpen(false)}
        currentGasUrl={gasUrl}
        onGasUrlSaved={(newUrl) => {
          setGasUrlState(newUrl);
          addToast(
            newUrl
              ? '구글 시트 연동 URL이 저장되었습니다.'
              : '구글 시트 연동 URL이 해제되었습니다. (로컬 서재)',
            'info'
          );
        }}
        onSyncGasData={handleSyncGasData}
      />
    </div>
  );
}

