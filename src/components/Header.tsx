import React from 'react';
import { BookOpen, Settings, ShieldCheck, UserCheck, CloudCheck, HardDrive, Sparkles, BookMarked } from 'lucide-react';

interface HeaderProps {
  currentTab: 'student' | 'teacher';
  onTabChange: (tab: 'student' | 'teacher') => void;
  isTeacherUnlocked: boolean;
  onOpenGasSetup: () => void;
  gasUrl: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  isTeacherUnlocked,
  onOpenGasSetup,
  gasUrl
}) => {
  const isGasConnected = Boolean(gasUrl && gasUrl.trim().startsWith('http'));

  return (
    <header className="sticky top-0 z-30 bg-[#FFFDF8] text-[#2A2421] shadow-md border-b-2 border-[#E5DCCB]">
      {/* Top Banner Marquee / Announcement Strip (Classic Bookstore Vibe) */}
      <div className="bg-[#FAF5ED] text-[#2A2421] text-xs py-1.5 px-4 border-b border-[#E5DCCB]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="bg-[#8C1D2A] text-amber-200 font-black px-1.5 py-0.5 rounded text-[10px] tracking-wider uppercase shadow-sm">
              학급 온라인 문고
            </span>
            <span className="font-semibold text-stone-800">
              📖 우리반 온라인 독서 서재에 오신 것을 환영합니다! 추천 도서를 둘러보고 나만의 독서 서평을 기록하세요.
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-amber-900 font-bold">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#8C1D2A]" />
              이달의 다독왕 실시간 집계 중
            </span>
          </div>
        </div>
      </div>

      {/* Main Bookstore Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand & Logo Section */}
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-[#8C1D2A] text-amber-200 rounded-2xl shadow-md border border-[#6D1520] flex items-center justify-center">
            <BookOpen className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#2A2421] font-serif">
                우리반 <span className="text-[#8C1D2A] font-black">전자 독서기록장</span>
              </h1>
              <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-black bg-amber-100 text-amber-950 border border-amber-300 shadow-sm">
                온라인 문고판
              </span>
            </div>
            <p className="text-xs text-stone-600 hidden sm:block mt-0.5 font-medium">
              독서 서평 작성 · 추천 도서 큐레이션 · 종합 다독왕 대시보드
            </p>
          </div>
        </div>

        {/* Sync Status & Mode Selector */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Connection Status Badge */}
          <button
            onClick={onOpenGasSetup}
            title="구글 시트 연동 상태 확인 및 설정"
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              isGasConnected
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100'
            }`}
          >
            {isGasConnected ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                <CloudCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>구글 시트 연동됨</span>
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5 text-amber-800" />
                <span>로컬 서재 보관</span>
              </>
            )}
          </button>

          {/* Mode Selector Tabs */}
          <div className="flex bg-[#F2ECE1] p-1 rounded-2xl border border-[#E5DCCB] shadow-inner">
            <button
              onClick={() => onTabChange('student')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentTab === 'student'
                  ? 'bg-[#8C1D2A] text-amber-200 shadow-md border border-[#6D1520]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>학생 서재</span>
            </button>

            <button
              onClick={() => onTabChange('teacher')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentTab === 'teacher'
                  ? 'bg-stone-900 text-amber-300 shadow-md border border-stone-800'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>교사 대시보드</span>
              {!isTeacherUnlocked && (
                <span className="text-[10px] bg-stone-800 px-1.5 py-0.2 rounded text-amber-300 border border-stone-700">
                  🔒
                </span>
              )}
            </button>
          </div>

          {/* GAS Settings Button */}
          <button
            onClick={onOpenGasSetup}
            className="p-2.5 bg-[#FAF5ED] hover:bg-amber-100/80 text-amber-950 rounded-2xl border border-[#E5DCCB] transition-all flex items-center gap-1.5 text-xs font-bold shadow-sm"
            title="구글 시트 연동 설정"
          >
            <Settings className="w-4 h-4 text-[#8C1D2A]" />
            <span className="hidden sm:inline">시트 연동</span>
          </button>
        </div>
      </div>
    </header>
  );
};


