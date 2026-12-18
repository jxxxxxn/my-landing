const content = {
  brand: 'When? Where? How?',
  pageTitle: 'When? Where? How? — 여행 계획을 한곳에',
  pageDescription: '여행 장소와 일정을 타임라인으로 모아, 다음에 어디로 갈지 쉽게 확인하세요.',
  navigation: [
    { id: 'problem', label: '여행의 불편함' },
    { id: 'solution', label: '이렇게 해결해요' },
    { id: 'faq', label: '자주 묻는 질문' },
    { id: 'preview', label: '서비스 미리보기' },
  ],
  navigationLabel: '주요 메뉴',
  theme: {
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  hero: {
    eyebrow: '여행 계획을 더 간단하게',
    title: '여기저기 흩어진 여행 계획, 한곳에',
    description:
      '여행 장소와 일정을 타임라인으로 모아, 다음에 어디로 갈지 쉽게 확인하세요.',
    action: '출시 소식 받기',
    proof: '계획부터 여행까지',
    proofEmphasis: '한 화면에서',
    scrollCue: '아래로 스크롤',
    previewLabel: '여행 일정 미리보기',
    mapLabel: '서울 여행',
    mapPlace: '경복궁',
    mapDetail: '첫 번째 여행 장소',
    itineraryTitle: '오늘의 일정',
    itinerary: [
      { time: '09:30', place: '경복궁', detail: '궁궐 산책', state: 'current' },
      { time: '12:00', place: '서촌 카페', detail: '점심과 커피', state: '' },
      { time: '15:30', place: '북촌 한옥마을', detail: '골목 둘러보기', state: '' },
    ],
  },
  problem: {
    eyebrow: '익숙한 여행 준비',
    title: '여행 계획, 확인할 때마다 여러 곳을 오가고 있나요?',
    description:
      '구글 지도에서 장소를 찾고 엑셀에서 일정을 확인하다 보면, 오늘 어디에 언제 갈지 한눈에 파악하기 어렵습니다.',
    points: ['장소 정보는 지도 앱에', '시간 계획은 문서와 메모에', '여행 중엔 다시 찾아 헤매기'],
  },
  solution: {
    eyebrow: '한곳에서 이어지는 계획',
    title: '여행 장소와 일정을 한곳에서',
    cards: [
      {
        number: '01',
        icon: 'map',
        title: '지도에서 장소 확인',
        description: '여행 장소를 지도와 연결해 어디에 있는지 살펴보세요.',
      },
      {
        number: '02',
        icon: 'time',
        title: '시간순으로 일정 확인',
        description: '여행 계획을 타임라인으로 정리해 오늘의 일정을 확인하세요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요',
    items: [
      {
        question: 'When? Where? How?는 어떤 서비스인가요?',
        answer: '여행 장소와 일정을 지도와 타임라인으로 한곳에 모아 확인할 수 있는 여행 계획 서비스입니다.',
      },
      {
        question: '여행 일정은 어떻게 정리할 수 있나요?',
        answer: '방문할 장소와 시간을 등록하면 지도에서 위치를 확인하고, 타임라인에서 시간순으로 일정을 살펴볼 수 있도록 준비하고 있습니다.',
      },
      {
        question: '서비스는 언제 출시되나요?',
        answer: '출시 일정을 준비하고 있습니다. 자세한 소식은 정해지는 대로 안내해드릴게요.',
      },
    ],
  },
  preview: {
    eyebrow: '여행 중에도 한눈에',
    title: '오늘 어디로 갈지, 한눈에',
    description:
      '지도와 타임라인을 함께 보며 오늘 갈 장소와 지금 갈 장소를 확인하는 모습을 보여드려요.',
    mapLabel: '오늘의 여행 동선',
    places: ['경복궁', '서촌', '북촌'],
    itineraryTitle: '여행 1일차',
    itineraryHeading: '오늘의 일정',
    itinerary: [
      { time: '09:30', place: '경복궁', detail: '관람 시작', state: 'current' },
      { time: '12:00', place: '서촌', detail: '점심 식사' },
      { time: '15:30', place: '북촌 한옥마을', detail: '마을 산책' },
    ],
    nowLabel: '지금 가는 곳',
  },
  waitlist: {
    eyebrow: '곧 만나요',
    title: '출시 소식을 가장 먼저 받아보세요',
    description:
      '이메일을 등록하고 When? Where? How?의 출시 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력하세요',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다. 출시 소식을 보내드릴게요.',
    storageError: '브라우저 저장 공간을 읽거나 쓸 수 없습니다. 설정을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: '여행의 모든 계획을 한곳에.',
  backToTop: '맨 위로',
}

export default content
