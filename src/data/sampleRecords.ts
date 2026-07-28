import { ReadingRecord } from '../types';

const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = String(now.getMonth() + 1).padStart(2, '0');

function getRecentDate(daysAgo: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const INITIAL_SAMPLE_RECORDS: ReadingRecord[] = [
  {
    id: 'rec_sample_01',
    grade: 5,
    classNum: 2,
    studentName: '김민준',
    bookTitle: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    publisher: '열린책들',
    summary: '사막에 불시착한 조종사가 다른 별에서 온 어린 왕자를 만나 사막여우와 장미에 대한 이야기를 듣게 되는 아름다운 이야기이다. 진짜 중요한 것은 눈에 보이지 않고 마음으로 보아야 한다는 깨달음을 준다.',
    thoughts: '길들인다는 것은 서로 관계를 맺고 책임지는 것이라는 문장이 마음 깊이 와닿았다. 나도 내 곁에 있는 친구들과 가족들에게 더 따뜻하고 책임감 있는 사람이 되고 싶다.',
    rating: 5,
    createdAt: getRecentDate(1),
    category: '문학'
  },
  {
    id: 'rec_sample_02',
    grade: 5,
    classNum: 2,
    studentName: '김민준',
    bookTitle: '마당을 나온 암탉',
    author: '황선미',
    publisher: '사계절',
    summary: '양계장에 갇혀 알만 낳던 암탉 잎싹이가 자유를 찾아 마당을 탈출하고, 청머리오리 아기 초록이를 엄마의 사랑으로 키워내는 감동적인 생명과 자유의 이야기이다.',
    thoughts: '잎싹이가 자신의 목숨을 바쳐 초록이를 지키고 키워내는 모습에서 가슴 뭉클한 모성애와 스스로 삶을 개척하는 용기를 배웠다.',
    rating: 5,
    createdAt: getRecentDate(3),
    category: '문학'
  },
  {
    id: 'rec_sample_03',
    grade: 5,
    classNum: 2,
    studentName: '김민준',
    bookTitle: '자전거 도둑',
    author: '박완서',
    publisher: '다림',
    summary: '시골에서 올라와 도심의 수남이가 양심과 성실함 사이에서 갈등하며 어른들의 이기적인 모습 속에서도 스스로 도덕성을 지키고자 노력하는 이야기.',
    thoughts: '수남이가 바람 부는 날 자전거를 들고 달아났던 사건을 통해 정직함의 가치를 알게 되었다. 거짓이나 변명보다 솔직함이 중요하다.',
    rating: 4,
    createdAt: getRecentDate(5),
    category: '문학'
  },
  {
    id: 'rec_sample_04',
    grade: 5,
    classNum: 1,
    studentName: '이지은',
    bookTitle: '아몬드',
    author: '손원평',
    publisher: '창비',
    summary: '뇌 속 아몬드 모양의 편도체가 작아 감정을 느끼지 못하는 소년 윤재가 불행한 사고 속에서도 주변의 사람들과 교감하며 세상으로 나아가는 성장을 그린 소설.',
    thoughts: '타인의 아픔에 공감하는 것이 얼마나 귀한지 알게 되었다. 나도 주변 친구들의 마음을 이해하려고 노력하는 따뜻한 친구가 되어야겠다.',
    rating: 5,
    createdAt: getRecentDate(2),
    category: '청소년문학'
  },
  {
    id: 'rec_sample_05',
    grade: 5,
    classNum: 1,
    studentName: '이지은',
    bookTitle: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의의자',
    summary: '서울 청파동 골목의 작은 편의점을 배경으로, 기억을 잃은 야간 알바생 독고 씨가 편의점을 찾는 다양한 손님들의 고단한 삶을 따뜻하게 위로하는 이야기.',
    thoughts: '작은 관심과 친절 한 마디가 한 사람의 인생을 바꿀 수 있다는 점이 놀라웠다. 마음이 훈훈해지는 따뜻한 책이었다.',
    rating: 5,
    createdAt: getRecentDate(4),
    category: '소설'
  },
  {
    id: 'rec_sample_06',
    grade: 5,
    classNum: 3,
    studentName: '박서준',
    bookTitle: '코스모스 (청소년판)',
    author: '칼 세이건',
    publisher: '사이언스북스',
    summary: '우주와 지구, 생명의 탄생 및 인간 문명의 발전을 과학적 탐구와 철학적 시선으로 풀어낸 교양 과학 서적.',
    thoughts: '우리가 살고 있는 지구가 우주 안에서 아주 작은 창백한 푸른 점이라는 것을 배웠다. 과학이 흥미롭고 앞으로 우주 과학자가 되고 싶은 꿈이 생겼다.',
    rating: 5,
    createdAt: getRecentDate(6),
    category: '과학'
  },
  {
    id: 'rec_sample_07',
    grade: 5,
    classNum: 3,
    studentName: '박서준',
    bookTitle: '이상한 과자가게 전천당',
    author: '히로시마 레이코',
    publisher: '길벗스쿨',
    summary: '행운의 손님에게 신비한 과자를 파는 가게 전천당의 주인 베니코와, 고민을 가진 아이들이 과자를 올바르게 사용하여 문제를 해결해나가는 판타지 시리즈.',
    thoughts: '욕심을 부리지 않고 과자의 설명서를 잘 읽는 것이 진정한 행운을 지키는 방법이라는 교훈이 신선했다.',
    rating: 4,
    createdAt: getRecentDate(8),
    category: '판타지'
  },
  {
    id: 'rec_sample_08',
    grade: 5,
    classNum: 2,
    studentName: '최유진',
    bookTitle: '해리 포터와 마법사의 돌',
    author: 'J.K. 롤링',
    publisher: '문학수첩',
    summary: '자신이 마법사임을 알게 된 해리 포터가 호그와트 마법학교에 입학하여 친구 론, 헤르미온느와 함께 마법 세계의 비밀을 밝혀나가는 모험.',
    thoughts: '친구들과의 우정과 용기가 가장 강력한 마법이라는 생각이 들었다. 상상력이 풍부해져서 밤새 읽었다.',
    rating: 5,
    createdAt: getRecentDate(7),
    category: '판타지'
  },
  {
    id: 'rec_sample_09',
    grade: 5,
    classNum: 1,
    studentName: '한도현',
    bookTitle: '설민석의 한국사 대모험',
    author: '설민석',
    publisher: '단꿈아이',
    summary: '타임머신을 타고 조선 시대와 고려 시대로 넘어가 역사적인 위인들의 활약상을 흥미진진하게 배우는 학습 만화.',
    thoughts: '역사는 지루한 줄만 알았는데 세종대왕님과 이순신 장군님의 지혜에 큰 감동을 받았다. 역사 공부에 자신감이 생겼다.',
    rating: 5,
    createdAt: getRecentDate(9),
    category: '역사'
  }
];
