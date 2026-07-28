import React, { useState } from 'react';
import { BookOpen, Sparkles, Star, PenTool, Bookmark, Check, Award, Compass, Search, Quote } from 'lucide-react';
import { CURATED_BOOKS, CuratedBook } from '../data/curatedBooks';

interface BookCurationSectionProps {
  onSelectBookForReview: (book: { title: string; author: string; publisher: string; category: string }) => void;
}

export const BookCurationSection: React.FC<BookCurationSectionProps> = ({ onSelectBookForReview }) => {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [curationSearch, setCurationSearch] = useState<string>('');

  const filteredBooks = CURATED_BOOKS.filter((b) => {
    const matchesTag = selectedTag === 'all' || b.badgeTag === selectedTag;
    const matchesSearch =
      b.title.toLowerCase().includes(curationSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(curationSearch.toLowerCase()) ||
      b.category.toLowerCase().includes(curationSearch.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border-2 border-[#E5DCCB] shadow-lg space-y-6">
      {/* Curation Top Header - Bookstore Vibe */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DCCB] pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-[#8C1D2A] text-amber-200 font-black text-[11px] rounded uppercase tracking-wider shadow-sm">
              온라인 문고 큐레이션
            </span>
            <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
              선생님 & 교과 엄선 도서
            </span>
          </div>
          <h2 className="text-2xl font-black text-[#2A2421] font-serif flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#8C1D2A]" />
            <span>우리반 이달의 추천 도서 & 베스트셀러</span>
          </h2>
          <p className="text-xs text-stone-600 mt-1">
            어떤 책을 읽을지 고민되나요? 추천 도서를 살펴보고 [서평 쓰기] 버튼을 누르면 서평 양식이 자동으로 채워집니다.
          </p>
        </div>

        {/* Search within Curation */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="추천 도서 제목, 저자 검색..."
            value={curationSearch}
            onChange={(e) => setCurationSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-[#DCD0B9] rounded-xl text-xs font-semibold text-stone-900 focus:ring-2 focus:ring-[#8C1D2A] focus:outline-none shadow-inner"
          />
        </div>
      </div>

      {/* Filter Badges / Tags */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'all', label: '전체 추천 도서' },
          { id: '선생님강추', label: '⭐ 선생님 강추' },
          { id: '교과연계', label: '📖 교과 연계 도서' },
          { id: '베스트셀러', label: '🔥 베스트셀러' },
          { id: '이달의도서', label: '🌟 이달의 명작' },
          { id: '고학년필독', label: '🎓 고학년 필독서' },
        ].map((tag) => (
          <button
            key={tag.id}
            onClick={() => setSelectedTag(tag.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedTag === tag.id
                ? 'bg-[#8C1D2A] text-amber-200 border-[#6D1520] shadow-md scale-[1.02]'
                : 'bg-white text-stone-700 border-[#E5DCCB] hover:bg-stone-100/80'
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-2xl p-5 border-2 border-[#EADFCB] hover:border-[#8C1D2A]/60 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Top Badge Banner */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 bg-stone-900 text-amber-300 font-extrabold text-[10px] rounded border border-stone-800">
                  {book.targetGrade}
                </span>
                <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 font-bold text-[10px] rounded border border-amber-300">
                  {book.category}
                </span>
                <span className="px-2 py-0.5 bg-[#8C1D2A]/10 text-[#8C1D2A] font-extrabold text-[10px] rounded">
                  {book.badgeTag}
                </span>
              </div>
              <div className="flex items-center text-amber-800 text-xs font-black shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500 mr-0.5" />
                {book.rating}
              </div>
            </div>

            {/* Book Info Section */}
            <div className="flex gap-4 mb-4">
              {/* Virtual Spine / Book Cover Graphic */}
              <div
                className={`w-20 h-28 bg-gradient-to-b ${book.coverBg} rounded-lg shadow-md p-2 flex flex-col justify-between text-white shrink-0 border border-white/20 relative overflow-hidden group-hover:scale-105 transition-transform`}
              >
                <div className="w-1 h-full bg-white/20 absolute left-1 top-0 shadow-sm" />
                <span className="text-[9px] font-bold opacity-80 uppercase tracking-widest pl-2">
                  {book.publisher}
                </span>
                <div className="pl-2 pr-1">
                  <h4 className="text-xs font-black font-serif leading-tight line-clamp-2">
                    {book.title}
                  </h4>
                  <p className="text-[9px] opacity-80 mt-0.5 truncate">{book.author}</p>
                </div>
                <div className="flex justify-end pl-2">
                  <Bookmark className="w-3.5 h-3.5 text-amber-300 fill-amber-300/40" />
                </div>
              </div>

              {/* Book Details & Synopsis */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <h3 className="text-lg font-black text-stone-900 font-serif leading-snug group-hover:text-[#8C1D2A] transition-colors truncate">
                  『{book.title}』
                </h3>
                <p className="text-xs text-stone-600 font-semibold flex items-center gap-1.5">
                  <span>저자: {book.author}</span>
                  <span>·</span>
                  <span>출판: {book.publisher}</span>
                </p>

                <p className="text-xs text-stone-700 leading-relaxed line-clamp-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 font-medium mt-1">
                  {book.synopsis}
                </p>
              </div>
            </div>

            {/* Teacher Recommendation Box */}
            <div className="p-3 bg-[#FAF5ED] rounded-xl border border-[#E5DCCB] mb-4 text-xs text-amber-950 flex items-start gap-2">
              <Quote className="w-4 h-4 text-[#8C1D2A] shrink-0 mt-0.5 opacity-80" />
              <p className="leading-snug font-medium text-[11px] text-stone-800">
                <strong className="text-[#8C1D2A] font-bold">선생님 한 줄 포인트:</strong>{' '}
                {book.teacherRecommendation}
              </p>
            </div>

            {/* Review Action Button */}
            <button
              onClick={() =>
                onSelectBookForReview({
                  title: book.title,
                  author: book.author,
                  publisher: book.publisher,
                  category: book.category,
                })
              }
              className="w-full py-2.5 bg-[#8C1D2A] hover:bg-[#6D1520] text-amber-200 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 border border-[#5C131B] shadow-sm hover:shadow"
            >
              <PenTool className="w-3.5 h-3.5 text-amber-300" />
              <span>이 책으로 바로 독서 서평 작성하기</span>
            </button>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#DCD0B9] text-stone-500 text-xs">
          검색된 추천 도서가 없습니다.
        </div>
      )}
    </div>
  );
};
