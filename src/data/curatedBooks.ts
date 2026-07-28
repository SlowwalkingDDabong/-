export interface CuratedBook {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: string;
  targetGrade: string;
  coverBg: string; // Tailored color badge for book spine/cover
  synopsis: string;
  teacherRecommendation: string;
  badgeTag: '선생님강추' | '교과연계' | '베스트셀러' | '이달의도서' | '고학년필독';
  rating: number;
}

export const CURATED_BOOKS: CuratedBook[] = [
  {
    id: 'book-1',
    title: '자전거 도둑',
    author: '박완서',
    publisher: '다림',
    category: '소설/문학',
    targetGrade: '4~6학년',
    coverBg: 'from-amber-700 to-amber-900',
    synopsis: '도시 도기문구점에서 일하는 수남이가 자전거 사건을 통해 양심과 도덕성, 인간적인 진실함의 가치를 배우는 가슴 뭉클한 성장 소설.',
    teacherRecommendation: '양심의 가치와 물질적 욕망 사이에서 고민하는 주인공의 모습을 통해 나의 도덕적 가치관을 돌아볼 수 있습니다.',
    badgeTag: '선생님강추',
    rating: 4.9
  },
  {
    id: 'book-2',
    title: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의의자',
    category: '소설/문학',
    targetGrade: '5~6학년',
    coverBg: 'from-emerald-700 to-emerald-900',
    synopsis: '청파동 골목길 작은 편의점에서 펼쳐지는 이웃들의 소소하지만 따뜻한 이야기. 삶의 힘겨움을 서로 위로하고 치유하는 대중적 명작.',
    teacherRecommendation: '타인에 대한 따뜻한 관심과 공감 능력이 우리 삶을 어떻게 변화시키는지 느껴볼 수 있습니다.',
    badgeTag: '베스트셀러',
    rating: 5.0
  },
  {
    id: 'book-3',
    title: '이상한 과자가게 전천당',
    author: '히로시마 레이코',
    publisher: '길벗스쿨',
    category: '동화/그림책',
    targetGrade: '3~5학년',
    coverBg: 'from-purple-700 to-purple-900',
    synopsis: '행운을 가진 손님만 찾을 수 있는 신비한 과자가게. 과자를 먹고 소원을 이루지만 마음의 욕심을 다스리지 못하면 커다란 대가를 치르게 됩니다.',
    teacherRecommendation: '재미있는 판타지 속에 인간의 올바른 선택과 절제의 중요성이 담겨 있어 독서의 즐거움을 줍니다.',
    badgeTag: '베스트셀러',
    rating: 4.8
  },
  {
    id: 'book-4',
    title: '마당을 나온 암탉',
    author: '황선미',
    publisher: '사계절',
    category: '동화/그림책',
    targetGrade: '3~6학년',
    coverBg: 'from-amber-800 to-yellow-900',
    synopsis: '양계장을 탈출해 진정한 자유와 모성애를 찾아 나선 암탉 잎싹의 감동적인 여정을 그린 우리나라 대표 명작 동화.',
    teacherRecommendation: '주체적인 삶을 살아가고자 하는 용기와 숭고한 사랑의 의미를 깊이 깨닫게 해주는 작품입니다.',
    badgeTag: '교과연계',
    rating: 4.9
  },
  {
    id: 'book-5',
    title: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    publisher: '인디고',
    category: '청소년/교양',
    targetGrade: '5~6학년',
    coverBg: 'from-blue-800 to-indigo-950',
    synopsis: '사막에 불시착한 조종사가 다른 별에서 온 어린 왕자를 만나 삶과 관계, 소중한 눈에 보이지 않는 진실에 대해 대화 나누는 클래식.',
    teacherRecommendation: '길들임과 책임감, 그리고 마음으로 보아야 진정 중요한 것을 알 수 있다는 인생의 지혜를 선물합니다.',
    badgeTag: '이달의도서',
    rating: 5.0
  },
  {
    id: 'book-6',
    title: '만복이네 떡집',
    author: '김리리',
    publisher: '비룡소',
    category: '동화/그림책',
    targetGrade: '1~4학년',
    coverBg: 'from-[#8C1D2A] to-[#5C131B]',
    synopsis: '나쁜 말만 일삼던 만복이가 이상한 떡집의 떡을 먹으며 따뜻한 언어와 표현을 배우고 친구들과 화해해 나가는 성장 이야기.',
    teacherRecommendation: '내가 쓰는 말이 나의 마음을 정한다는 교훈을 일상적이고 유쾌한 사건으로 전달해 줍니다.',
    badgeTag: '교과연계',
    rating: 4.8
  },
  {
    id: 'book-7',
    title: '푸른 사자 와니니',
    author: '이현',
    publisher: '창비',
    category: '소설/문학',
    targetGrade: '4~6학년',
    coverBg: 'from-teal-800 to-slate-900',
    synopsis: '무리에 쫓겨난 작고 약한 암사자 와니니가 아프리카 초원에서 약점을 극복하고 멋진 리더로 성장하는 장대하고 감동적인 대자연의 서사.',
    teacherRecommendation: '나 자신의 한계를 지레 결정짓지 않고 차근차근 당당하게 성장하는 용기를 북돋워 주는 책입니다.',
    badgeTag: '고학년필독',
    rating: 4.9
  },
  {
    id: 'book-8',
    title: '시간을 파는 상점',
    author: '김선영',
    publisher: '자음과모음',
    category: '청소년/교양',
    targetGrade: '5~6학년',
    coverBg: 'from-stone-700 to-stone-900',
    synopsis: '시간이라는 추상적 소재를 바탕으로 크고 작은 부탁을 처리하는 인터넷 카페를 개설하며 일어나는 미스터리 성장 소설.',
    teacherRecommendation: '지금 나에게 주어진 시간의 소중함과 타인의 고민에 귀 기울이는 인내심을 배울 수 있습니다.',
    badgeTag: '고학년필독',
    rating: 4.9
  }
];
