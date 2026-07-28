import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Trophy, Crown, Medal, Flame, BookOpen, Award, Bookmark } from 'lucide-react';
import { ReadingRecord } from '../types';

interface ReadingKingWidgetProps {
  records: ReadingRecord[];
  onSelectStudent?: (name: string) => void;
}

export const ReadingKingWidget: React.FC<ReadingKingWidgetProps> = ({ records, onSelectStudent }) => {
  // Calculate top readers for current month
  const topReaders = useMemo(() => {
    const now = new Date();
    const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    // Filter by current month or fall back to overall if empty
    let filteredRecords = records.filter(r => r.createdAt && r.createdAt.startsWith(currentYearMonth));
    if (filteredRecords.length === 0) {
      filteredRecords = records; // fallback to overall
    }

    const counts: { [key: string]: { studentName: string; grade: number; classNum: number; count: number; recentBook: string } } = {};

    filteredRecords.forEach(r => {
      const key = `${r.grade}학년_${r.classNum}반_${r.studentName}`;
      if (!counts[key]) {
        counts[key] = {
          studentName: r.studentName,
          grade: r.grade,
          classNum: r.classNum,
          count: 0,
          recentBook: r.bookTitle,
        };
      }
      counts[key].count += 1;
      counts[key].recentBook = r.bookTitle;
    });

    const sorted = Object.values(counts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    return sorted;
  }, [records]);

  const currentMonthName = new Date().getMonth() + 1;

  if (records.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#FAF5ED] text-stone-900 rounded-3xl p-6 sm:p-7 shadow-md border-2 border-[#E5DCCB] relative overflow-hidden my-6">
      {/* Header section: Bookstore Hall of Fame */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative z-10 border-b border-[#E5DCCB] pb-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-[#8C1D2A] text-amber-200 rounded-2xl shadow-md border border-[#6D1520]">
            <Trophy className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-100 text-amber-950 font-black text-[11px] px-2 py-0.5 rounded border border-amber-300 uppercase tracking-wider">
                이달의 문고 베스트
              </span>
              <h2 className="text-xl font-black tracking-tight text-stone-900 flex items-center gap-1.5 font-serif">
                {currentMonthName}월 학급 다독왕 랭킹 3
              </h2>
            </div>
            <p className="text-xs text-stone-600 mt-1 font-medium">
              가장 많은 책을 읽고 서평을 기록한 우리반 다독왕 멤버입니다.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-[#E5DCCB] text-xs text-amber-950 font-bold shadow-sm">
          <Flame className="w-4 h-4 text-[#8C1D2A] animate-pulse" />
          <span>누적 작성 서평 <strong>{records.length}권</strong></span>
        </div>
      </div>

      {/* Top 1 ~ 3 Bookstore Hall of Fame Cards */}
      {topReaders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          {topReaders.map((reader, index) => {
            const rank = index + 1;
            const isFirst = rank === 1;
            const isSecond = rank === 2;

            return (
              <motion.div
                key={`${reader.grade}-${reader.classNum}-${reader.studentName}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => onSelectStudent && onSelectStudent(reader.studentName)}
                className={`relative rounded-2xl p-5 transition-all cursor-pointer border-2 flex flex-col justify-between shadow-sm hover:shadow-md ${
                  isFirst
                    ? 'bg-white border-[#8C1D2A] ring-2 ring-[#8C1D2A]/20'
                    : isSecond
                    ? 'bg-white border-amber-400'
                    : 'bg-white border-[#E5DCCB]'
                }`}
              >
                {/* Bookstore Ribbon Badge */}
                <div className="absolute top-0 right-4 transform -translate-y-1">
                  <div className={`px-2.5 py-1 text-[11px] font-black rounded-b-md shadow-sm flex items-center gap-1 ${
                    isFirst ? 'bg-[#8C1D2A] text-amber-200 border-t-0' :
                    isSecond ? 'bg-amber-400 text-stone-950' :
                    'bg-stone-800 text-stone-100'
                  }`}>
                    <Bookmark className="w-3 h-3 fill-current" />
                    <span>BEST {rank}</span>
                  </div>
                </div>

                {/* Crown / Rank Tag */}
                <div className="flex items-center justify-between mb-3 pr-16">
                  <div className="flex items-center gap-1.5">
                    {isFirst && (
                      <span className="p-1 bg-[#8C1D2A] text-amber-200 rounded shadow-sm">
                        <Crown className="w-4 h-4 fill-amber-200" />
                      </span>
                    )}
                    {isSecond && (
                      <span className="p-1 bg-amber-400 text-stone-950 rounded shadow-sm">
                        <Medal className="w-4 h-4" />
                      </span>
                    )}
                    {!isFirst && !isSecond && (
                      <span className="p-1 bg-stone-700 text-stone-100 rounded shadow-sm">
                        <Award className="w-4 h-4" />
                      </span>
                    )}
                    <span className="text-xs font-black text-[#8C1D2A]">
                      {rank}위 다독왕
                    </span>
                  </div>
                </div>

                {/* Student Info */}
                <div className="my-2">
                  <span className="text-xs font-bold text-amber-950 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                    {reader.grade}학년 {reader.classNum}반
                  </span>
                  <h3 className="text-lg font-black text-stone-900 tracking-tight flex items-center gap-1.5 mt-2 font-serif">
                    {reader.studentName}
                    <span className="text-xs font-semibold text-stone-600">학생</span>
                  </h3>
                </div>

                {/* Count and Recent Book */}
                <div className="mt-2 pt-2.5 border-t border-[#E5DCCB] flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-bold">월간 서평 완독</span>
                    <span className="text-[#8C1D2A] font-black text-sm flex items-center gap-1 bg-amber-100/60 px-2 py-0.5 rounded border border-amber-300">
                      <BookOpen className="w-3.5 h-3.5" />
                      {reader.count}권
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 truncate mt-1 font-medium">
                    <span className="text-stone-500">최근 읽은 책:</span>{' '}
                    <span className="font-bold text-stone-900">『{reader.recentBook}』</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-stone-600 text-sm font-medium">
          아직 이번 달 등록된 독서 서평이 없습니다. 첫 번째 다독왕에 도전해보세요!
        </div>
      )}
    </div>
  );
};


