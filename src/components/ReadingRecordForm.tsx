import React, { useState, useEffect } from 'react';
import { BookPlus, Sparkles, Send, CheckCircle2, Star, User, BookOpen, FileText, Heart, RefreshCw, Bookmark } from 'lucide-react';
import { ReadingRecord } from '../types';

interface ReadingRecordFormProps {
  onSubmitRecord: (record: ReadingRecord) => Promise<void>;
  isSubmitting: boolean;
  prefilledBook?: { title: string; author: string; publisher: string; category: string } | null;
}

const CATEGORIES = ['소설/문학', '인문/역사', '과학/환경', '청소년/교양', '동화/그림책', '자기계발', '기타'];

export const ReadingRecordForm: React.FC<ReadingRecordFormProps> = ({ onSubmitRecord, isSubmitting, prefilledBook }) => {
  const [grade, setGrade] = useState<number>(5);
  const [classNum, setClassNum] = useState<number>(1);
  const [studentName, setStudentName] = useState<string>('');
  const [bookTitle, setBookTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [publisher, setPublisher] = useState<string>('');
  const [category, setCategory] = useState<string>('소설/문학');
  const [summary, setSummary] = useState<string>('');
  const [thoughts, setThoughts] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (prefilledBook) {
      setBookTitle(prefilledBook.title || '');
      setAuthor(prefilledBook.author || '');
      setPublisher(prefilledBook.publisher || '');
      if (prefilledBook.category && CATEGORIES.includes(prefilledBook.category)) {
        setCategory(prefilledBook.category);
      }
    }
  }, [prefilledBook]);

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!studentName.trim()) errs.studentName = '학생 이름을 입력해 주세요.';
    if (!bookTitle.trim()) errs.bookTitle = '도서명을 입력해 주세요.';
    if (!author.trim()) errs.author = '지은이(저자)를 입력해 주세요.';
    if (!summary.trim()) errs.summary = '줄거리를 작성해 주세요.';
    if (!thoughts.trim()) errs.thoughts = '소감을 작성해 주세요.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newRecord: ReadingRecord = {
      id: `rec_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      grade,
      classNum,
      studentName: studentName.trim(),
      bookTitle: bookTitle.trim(),
      author: author.trim(),
      publisher: publisher.trim() || '미상',
      summary: summary.trim(),
      thoughts: thoughts.trim(),
      rating,
      createdAt: new Date().toISOString().slice(0, 10),
      category,
    };

    await onSubmitRecord(newRecord);

    // Reset fields except student info for easy continuous input
    setBookTitle('');
    setAuthor('');
    setPublisher('');
    setSummary('');
    setThoughts('');
    setErrors({});
  };

  return (
    <div className="bg-[#FFFDF9] rounded-3xl shadow-lg border-2 border-[#EADFCB] p-6 sm:p-8 transition-all relative overflow-hidden">
      {/* Top Banner Ribbon */}
      <div className="flex items-center justify-between pb-5 border-b border-[#EADFCB] mb-6">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-[#8C1D2A] text-amber-200 rounded-2xl shadow-md border border-[#6D1520]">
            <BookPlus className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-100 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded border border-amber-300 uppercase">
                온라인 서평 등록
              </span>
              <h2 className="text-xl font-black text-stone-900 font-serif">
                새 독서 서평 작성하기
              </h2>
            </div>
            <p className="text-xs text-stone-600 mt-1 font-medium">
              읽은 책의 명대사, 핵심 줄거리, 나만의 별점과 서평을 남겨 학급 서재에 공유해보세요.
            </p>
          </div>
        </div>
      </div>

      {prefilledBook && (
        <div className="mb-6 p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-xs text-amber-950 font-semibold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#8C1D2A]" />
            추천 도서 <strong>『{prefilledBook.title}』</strong> 도서 정보가 자동 반영되었습니다!
          </span>
          <span className="text-[11px] text-stone-500 font-normal">아래 내용을 보완하여 작성해보세요</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Student Info Section */}
        <div className="bg-[#FAF5ED] p-4 sm:p-5 rounded-2xl border border-[#E5DCCB] space-y-4">
          <div className="flex items-center gap-2 text-xs font-black text-[#8C1D2A] uppercase tracking-wider">
            <User className="w-4 h-4 text-[#8C1D2A]" />
            <span>작성 독자(학생) 정보</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                학년
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <option key={g} value={g}>{g}학년</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                반
              </label>
              <select
                value={classNum}
                onChange={(e) => setClassNum(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                  <option key={c} value={c}>{c}반</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                학생 이름 <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="예: 홍길동"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className={`w-full px-3 py-2 bg-white border ${
                  errors.studentName ? 'border-rose-500' : 'border-[#DCD0B9]'
                } rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none`}
              />
              {errors.studentName && (
                <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.studentName}</p>
              )}
            </div>
          </div>
        </div>

        {/* 2. Book Information */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-black text-[#8C1D2A] uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-[#8C1D2A]" />
            <span>도서 및 출판 정보</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-stone-800 mb-1">
                도서명 <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="책 제목을 입력하세요 (예: 자전거 도둑)"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                className={`w-full px-3 py-2 bg-white border ${
                  errors.bookTitle ? 'border-rose-500' : 'border-[#DCD0B9]'
                } rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none`}
              />
              {errors.bookTitle && (
                <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.bookTitle}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                지은이(저자) <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="저자 이름"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className={`w-full px-3 py-2 bg-white border ${
                  errors.author ? 'border-rose-500' : 'border-[#DCD0B9]'
                } rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none`}
              />
              {errors.author && (
                <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.author}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                출판사
              </label>
              <input
                type="text"
                placeholder="출판사 (선택)"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                서점 카테고리 (분야)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#DCD0B9] rounded-xl text-sm font-bold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                독자 별점 평가
              </label>
              <div className="flex items-center gap-1.5 py-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-black text-amber-950 ml-2">
                  {rating}.0점 / 5.0점
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Summary & Thoughts */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-black text-[#8C1D2A] uppercase tracking-wider">
            <FileText className="w-4 h-4 text-[#8C1D2A]" />
            <span>줄거리 및 서평 작성</span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-stone-800">
                책 줄거리 요약 <span className="text-rose-600">*</span>
              </label>
              <span className="text-[11px] font-mono text-stone-500">
                {summary.length}자 입력됨
              </span>
            </div>
            <textarea
              rows={3}
              placeholder="책의 주요 줄거리와 인상 깊었던 핵심 사건을 적어주세요."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className={`w-full px-3.5 py-2.5 bg-white border ${
                errors.summary ? 'border-rose-500' : 'border-[#DCD0B9]'
              } rounded-xl text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none resize-none shadow-inner`}
            />
            {errors.summary && (
              <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.summary}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-stone-800">
                나만의 서평 및 느낀 교훈 <span className="text-rose-600">*</span>
              </label>
              <span className="text-[11px] font-mono text-stone-500">
                {thoughts.length}자 입력됨
              </span>
            </div>
            <textarea
              rows={3}
              placeholder="이 책을 통해 배우거나 새롭게 알게 된 생각, 마음의 교훈을 자유롭게 작성해 보세요."
              value={thoughts}
              onChange={(e) => setThoughts(e.target.value)}
              className={`w-full px-3.5 py-2.5 bg-white border ${
                errors.thoughts ? 'border-rose-500' : 'border-[#DCD0B9]'
              } rounded-xl text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none resize-none shadow-inner`}
            />
            {errors.thoughts && (
              <p className="text-xs text-rose-600 mt-1 font-semibold">{errors.thoughts}</p>
            )}
          </div>
        </div>

        {/* Action button */}
        <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#EADFCB]">
          <button
            type="button"
            onClick={() => {
              setBookTitle('');
              setAuthor('');
              setPublisher('');
              setSummary('');
              setThoughts('');
              setErrors({});
            }}
            className="px-4 py-2.5 rounded-xl border border-[#DCD0B9] text-stone-700 hover:bg-amber-100/50 text-sm font-bold transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>초기화</span>
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-[#8C1D2A] hover:bg-[#6D1520] text-amber-200 rounded-xl font-black shadow-md hover:shadow-lg text-sm transition-all flex items-center gap-2 border border-[#5C131B] disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>서평 등록 중...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-amber-300" />
                <span>독서 서평 등록하기</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};


