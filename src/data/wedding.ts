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
    shareUrl: string;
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
    title: '박병수 ♥ 강보현 결혼식에 초대합니다',
    description: '2027년 6월 5일 토요일 오전 11시 · 파티오벨라',
    shareUrl: 'https://bysu-park.github.io/wedding-invitation/',
    ogImage: '',
    kakaoJsKey: '',
  },

  hero: {
    scriptTitle: 'our wedding day',
    coverImage: '', // 예: './images/cover.jpg'
  },

  date: {
    year: 2027,
    month: 6,
    day: 5,
    hour: 11,
    minute: 0,
  },

  groom: {
    fullName: '박병수',
    firstName: '병수',
    relation: '차남',
    phone: '010-0000-0001',
    father: { name: '박해식', isDeceased: false, phone: '010-0000-0002' },
    mother: { name: '이옥란', isDeceased: false, phone: '010-0000-0003' },
  },

  bride: {
    fullName: '강보현',
    firstName: '보현',
    relation: '장녀',
    phone: '010-0000-0004',
    father: { name: '강명준', isDeceased: false, phone: '010-0000-0005' },
    mother: { name: '조은영', isDeceased: false, phone: '010-0000-0006' },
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
    name: '파티오벨라',
    hall: '',
    address: '경기도 안양시 동안구 시민대로 159번길 25',
    searchKeyword: '파티오벨라',
    transport: [
      {
        title: '지하철',
        text: '4호선 범계역 7번 출구 도보 약 3분\n(평화공원 바로 옆 단독 건물)',
      },
      {
        title: '버스',
        text: '범계역·안양시청 정류장 하차 후 도보 이동',
      },
      {
        title: '주차 안내',
        text: '건물 지상·지하 주차장 이용 가능 (하객 2시간 무료 주차)',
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
        holder: '박병수',
        bank: '새마을금고',
        number: '9003-2478-33664',
        kakaoPayUrl: 'https://qr.kakaopay.com/',
      },
    ],
    bride: [
      {
        role: '신부',
        holder: '강보현',
        bank: '농협은행',
        number: '356-1234-5678-90',
        kakaoPayUrl: 'https://qr.kakaopay.com/',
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
