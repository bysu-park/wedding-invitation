export interface ParentInfo {
  name: string;
  isDeceased?: boolean;
  phone?: string;
}

export interface PersonInfo {
  fullName: string;
  firstName: string;
  relation: string; // 예: 장남, 차남, 장녀, 차녀, 아들, 딸
  phone: string;
  father: ParentInfo;
  mother: ParentInfo;
}

export interface AccountItem {
  role: string;
  holder: string;
  bank: string;
  number: string;
  kakaoPayUrl?: string;
}

export interface TransportItem {
  title: string;
  text: string;
}

export interface WeddingData {
  meta: {
    title: string;
    description: string;
    ogImage: string;
    kakaoJsKey: string; // 카카오 개발자 콘솔 JavaScript 키 (미설정 시 Web Share / URL 복사로 대체)
  };
  hero: {
    scriptTitle: string;
    coverImage: string;
  };
  date: {
    year: number;
    month: number;
    day: number;
    hour: number; // 24시간제
    minute: number;
  };
  groom: PersonInfo;
  bride: PersonInfo;
  greeting: {
    subtitle: string;
    title: string;
    paragraphs: string[];
  };
  venue: {
    name: string;
    hall: string;
    address: string;
    searchKeyword: string;
    transport: TransportItem[];
  };
  gallery: string[];
  accounts: {
    description: string;
    groom: AccountItem[];
    bride: AccountItem[];
  };
  wreathNotice: string;
  bgm: {
    enabled: boolean;
    src: string;
  };
  confetti: {
    enabled: boolean;
  };
}

/**
 * ▼▼▼ 이 파일만 수정하면 청첩장 전체 내용이 반영됩니다 ▼▼▼
 */
export const WEDDING_DATA: WeddingData = {
  meta: {
    title: '김지헌 ♥ 김서영 결혼식에 초대합니다',
    description: '2026년 6월 6일 토요일 오후 5시 · 더베뉴지서울 2층 베뉴지홀',
    ogImage: '',
    kakaoJsKey: '',
  },

  hero: {
    scriptTitle: 'our wedding day',
    coverImage: '', // 예: './images/cover.jpg'
  },

  date: {
    year: 2026,
    month: 6,
    day: 6,
    hour: 17,
    minute: 0,
  },

  groom: {
    fullName: '김지헌',
    firstName: '지헌',
    relation: '차남',
    phone: '010-0000-0001',
    father: { name: '김관범', isDeceased: false, phone: '010-0000-0002' },
    mother: { name: '김은경', isDeceased: false, phone: '010-0000-0003' },
  },

  bride: {
    fullName: '김서영',
    firstName: '서영',
    relation: '장녀',
    phone: '010-0000-0004',
    father: { name: '김성회', isDeceased: false, phone: '010-0000-0005' },
    mother: { name: '김혜선', isDeceased: false, phone: '010-0000-0006' },
  },

  greeting: {
    subtitle: 'INVITATION',
    title: '소중한 분들을 초대합니다',
    paragraphs: [
      '서로에게 가장 편안한 사람이 되어\n오랜 시간 함께 걸어온 두 사람이\n이제 부부라는 이름으로 새로운 출발을 합니다.',
      '저희의 소중한 첫걸음에 함께 자리하시어\n따뜻한 마음으로 축복해 주시면\n더없는 기쁨으로 간직하겠습니다.',
    ],
  },

  venue: {
    name: '더베뉴지서울',
    hall: '2층 베뉴지홀',
    address: '서울 강서구 강서로 388',
    searchKeyword: '더베뉴지서울',
    transport: [
      {
        title: '지하철',
        text: '5호선 발산역 3번 출구 도보 약 2분',
      },
      {
        title: '버스',
        text: '발산역·우장산힐스테이트 정류장 하차\n간선 601, 605, 654 / 지선 6630, 6632, 6642',
      },
      {
        title: '주차 안내',
        text: '웨딩홀 건물 지하 주차장 이용 (하객 2시간 무료 주차)',
      },
      {
        title: '셔틀버스',
        text: '예식 1시간 전부터 발산역 3번 출구 앞 수시 운행',
      },
    ],
  },

  // public/images/gallery/ 에 사진을 넣은 뒤 경로를 추가하세요.
  gallery: [],

  accounts: {
    description:
      '멀리서도 축하의 마음을\n전하고 싶으신 분들을 위해\n계좌번호를 안내드립니다.\n소중한 축하에 깊이 감사드립니다.',
    groom: [
      {
        role: '신랑',
        holder: '김지헌',
        bank: '국민은행',
        number: '110-123-456789',
        kakaoPayUrl: 'https://qr.kakaopay.com/',
      },
      {
        role: '신랑 아버지',
        holder: '김관범',
        bank: '국민은행',
        number: '110-234-567890',
      },
      {
        role: '신랑 어머니',
        holder: '김은경',
        bank: '우리은행',
        number: '1002-345-678901',
      },
    ],
    bride: [
      {
        role: '신부',
        holder: '김서영',
        bank: '농협은행',
        number: '356-1234-5678-90',
        kakaoPayUrl: 'https://qr.kakaopay.com/',
      },
      {
        role: '신부 아버지',
        holder: '김성회',
        bank: '농협은행',
        number: '302-2345-6789-01',
      },
      {
        role: '신부 어머니',
        holder: '김혜선',
        bank: '신한은행',
        number: '110-345-678901',
      },
    ],
  },

  wreathNotice:
    '예식장 여건상 축하 화환은 정중히 사양합니다.\n감사한 마음만 소중히 간직하겠습니다.',

  bgm: {
    enabled: true,
    src: './music/bgm.mp3',
  },

  confetti: {
    enabled: true,
  },
};
