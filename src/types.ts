export interface ReadingRecord {
  id: string;
  grade: number;        // 학년 (1~6)
  classNum: number;     // 반
  studentName: string;  // 학생 이름
  bookTitle: string;    // 도서명
  author: string;       // 지은이
  publisher: string;    // 출판사
  summary: string;      // 줄거리
  thoughts: string;     // 간단한 소감
  rating?: number;      // 별점 (1~5, 선택)
  createdAt: string;    // 작성일시 (ISO 또는 YYYY-MM-DD HH:mm)
  category?: string;    // 도서 분야 (문학, 비문학, 과학, 역사 등)
}

export interface TeacherSettings {
  passwordHash: string; // 기본 비밀번호: 1234
  isUnlocked: boolean;
}

export interface ReadingKing {
  rank: number;
  studentName: string;
  grade: number;
  classNum: number;
  count: number;
  recentBookTitle?: string;
}

export interface FilterOptions {
  searchQuery: string;
  gradeFilter: number | 'all';
  classFilter: number | 'all';
  sortBy: 'newest' | 'oldest' | 'title';
  selectedCategory: string;
}
