import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Star, Calendar, User, ArrowRight, Trash2, Bookmark, Quote } from 'lucide-react';
import { ReadingRecord } from '../types';

interface RecordCardProps {
  record: ReadingRecord;
  onViewDetail: (record: ReadingRecord) => void;
  isTeacherMode?: boolean;
  onDeleteRecord?: (id: string) => void;
}

export const RecordCard: React.FC<RecordCardProps> = ({
  record,
  onViewDetail,
  isTeacherMode = false,
  onDeleteRecord
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group bg-[#FFFDF9] rounded-2xl p-5 border-2 border-[#EADFCB] shadow-sm hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between relative overflow-hidden"
    >
      {/* Left Vertical Book Spine Accent */}
      <div className="absolute top-0 left-0 bottom-0 w-2 bg-gradient-to-b from-[#0F2B5C] via-[#103580] to-[#0A1C3B] group-hover:w-2.5 transition-all" />

      {/* Top Tag & Date Header */}
      <div className="pl-2">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 bg-[#102A54] text-amber-300 font-extrabold text-xs rounded border border-blue-900 shadow-sm">
              {record.grade}학년 {record.classNum}반
            </span>
            <span className="px-2.5 py-0.5 bg-amber-100/80 text-amber-900 font-bold text-xs rounded border border-amber-200 flex items-center gap-1">
              <User className="w-3 h-3 text-amber-700" />
              {record.studentName} 독자
            </span>
            {record.category && (
              <span className="px-2 py-0.5 bg-blue-50 text-blue-800 text-[11px] font-bold rounded border border-blue-200">
                [{record.category}]
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-slate-400 text-[11px] shrink-0 font-mono">
            <Calendar className="w-3.5 h-3.5" />
            <span>{record.createdAt}</span>
          </div>
        </div>

        {/* Book Title & Author (Online Bookstore Style) */}
        <div className="my-2.5">
          <h3 className="text-lg font-black text-slate-900 group-hover:text-[#0F2B5C] transition-colors line-clamp-1 flex items-center gap-2 font-serif">
            <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
            <span>『{record.bookTitle}』</span>
          </h3>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
            <span className="font-bold text-slate-800">{record.author}</span> 저자
            {record.publisher && record.publisher !== '미상' && (
              <span className="text-slate-500"> | 출판사: {record.publisher}</span>
            )}
          </p>
        </div>

        {/* Rating Stars - Bookstore Review Style */}
        <div className="flex items-center gap-1.5 my-3 bg-amber-50/80 px-3 py-1.5 rounded-lg border border-amber-200/80 w-fit">
          <span className="text-[11px] font-bold text-amber-900">독자 평점</span>
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < (record.rating || 5)
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-black text-amber-800 ml-0.5">
            {record.rating || 5}.0 / 5.0
          </span>
        </div>

        {/* Summary Snippet */}
        <div className="mt-3 bg-white p-3.5 rounded-xl border border-[#E5D7BE] relative">
          <Quote className="w-4 h-4 text-amber-300 absolute top-2 right-2 opacity-50" />
          <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed font-sans">
            <strong className="text-amber-900 font-bold">줄거리 요약:</strong> {record.summary}
          </p>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="mt-4 pt-3 border-t border-[#EADFCB] flex items-center justify-between gap-2 pl-2">
        <button
          onClick={() => onViewDetail(record)}
          className="text-xs font-bold text-[#0F2B5C] bg-amber-300/60 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-lg border border-amber-400/80 flex items-center gap-1.5 transition-all group-hover:translate-x-0.5 shadow-sm"
        >
          <span>서평 및 상세 감상평 읽기</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {isTeacherMode && onDeleteRecord && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeleteRecord(record.id);
            }}
            className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-100/80 rounded-lg transition-colors text-xs flex items-center gap-1 font-bold border border-rose-200"
            title="기록 삭제"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>삭제</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

