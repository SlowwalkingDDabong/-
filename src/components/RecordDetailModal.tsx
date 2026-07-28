import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, User, Calendar, Star, Printer, Quote, Building, Bookmark } from 'lucide-react';
import { ReadingRecord } from '../types';

interface RecordDetailModalProps {
  record: ReadingRecord | null;
  onClose: () => void;
}

export const RecordDetailModal: React.FC<RecordDetailModalProps> = ({ record, onClose }) => {
  if (!record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-[#EADFCB] max-w-2xl w-full p-6 sm:p-8 my-8 relative overflow-hidden"
        >
          {/* Header Bar - Bookstore Style */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EADFCB] mb-6">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="px-2.5 py-0.5 bg-[#102A54] text-amber-300 font-extrabold text-xs rounded border border-blue-900 shadow-sm">
                  {record.grade}학년 {record.classNum}반
                </span>
                <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 font-bold text-xs rounded border border-amber-200 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-700" />
                  {record.studentName} 학생 서평
                </span>
                {record.category && (
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-800 font-bold text-xs rounded border border-blue-200">
                    [{record.category}]
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2 font-serif">
                <BookOpen className="w-6 h-6 text-amber-600 shrink-0" />
                <span>『{record.bookTitle}』</span>
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-amber-100/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Book Metadata - Online Bookstore Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-[#F7F2E7] rounded-2xl border border-[#E5D7BE] mb-6 text-xs">
            <div>
              <span className="text-slate-500 block mb-1 font-bold">저자(지은이)</span>
              <span className="font-bold text-slate-900 text-sm">
                {record.author}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1 font-bold">출판사</span>
              <span className="font-semibold text-slate-800 text-sm flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-amber-700" />
                {record.publisher || '미상'}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-slate-500 block mb-1 font-bold">작성일 & 추천 별점</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-700 font-mono font-bold">
                  {record.createdAt}
                </span>
                <span className="flex items-center text-amber-700 font-black">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 mr-0.5" />
                  {record.rating || 5}.0
                </span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            {/* Summary */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-serif">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                핵심 줄거리 요약
              </h3>
              <div className="p-4 bg-white rounded-2xl border border-[#EADFCB] text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-sans shadow-inner">
                {record.summary}
              </div>
            </div>

            {/* Thoughts */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-serif">
                <span className="w-2.5 h-2.5 rounded-full bg-[#102A54]" />
                독자 서평 및 감상 소감
              </h3>
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/80 text-sm text-slate-900 leading-relaxed whitespace-pre-wrap relative shadow-sm">
                <Quote className="w-6 h-6 text-amber-300 absolute top-3 right-3 pointer-events-none opacity-60" />
                {record.thoughts}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-8 pt-4 border-t border-[#EADFCB] flex items-center justify-between">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>독서 서평 인쇄하기</span>
            </button>

            <button
              onClick={onClose}
              className="px-6 py-2 bg-[#102A54] hover:bg-[#0A1C3B] text-amber-300 rounded-xl text-xs font-black transition-colors border border-amber-400/40 shadow-md"
            >
              닫기
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

