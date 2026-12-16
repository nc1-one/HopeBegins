import type { FreedomCopy } from '../copy';

/**
 * The words around the Freedom paths in Korean (해요체): the hub, buttons,
 * the daily check-in and the word of hope's headings. The paths' own days
 * live in the other files of this folder.
 */

export const COPY_KO: FreedomCopy = {
  hub: {
    title: '자유',
    lead: '무엇에서 벗어나고 싶은지 골라 보세요. 과정마다 21일, 하루 5분쯤 걸려요. 매일 마지막에는 휴대폰을 내려놓고 실제 생활에서 해 볼 일이 하나 있어요.',
    pick: '과정 고르기',
    howTitle: '21일은 이렇게 진행돼요',
    how: [
      {
        title: '오늘의 생각과 미션',
        text: '매일 지금 씨름하는 것에 관한 생각 하나, 눌러서 하는 연습 하나, 오늘 이따가 할 미션 하나가 있어요. 5분쯤 걸려요.',
      },
      {
        title: '매일 체크인하기',
        text: '오늘 어땠는지 한 번만 누르면 돼요. 좋았던 날은 합계에 더해지고, 그 합계는 절대 줄지 않아요.',
      },
      {
        title: '하루 놓쳐도 그대로예요',
        text: '끊길 기록 같은 건 없어요. 하루를 놓치거나 실수해도, 합계는 그대로 두고 멈춘 곳에서 다시 이어 가면 돼요.',
      },
      {
        title: '내 휴대폰에만 남아요',
        text: '계정이 필요 없어요. 누른 내용은 이 휴대폰에만 남아요. 저희는 무언가를 했다는 것만 세고, 무엇을 골랐는지는 절대 보지 않아요.',
      },
    ],
    privacy: '계정이 필요 없어요. 누른 내용은 이 휴대폰에만 남아요.',
  },
  start: '1일 차 시작하기',
  continueDay: (day) => `${day}일 차 이어서 하기`,
  allDone: '21일을 모두 마쳤어요',
  daysDone: (done) => `21일 중 ${done}일 완료`,
  dayOf: (day) => `21일 중 ${day}일 차`,
  dayN: (day) => `${day}일 차`,
  today: '오늘',
  idea: '오늘의 생각',
  tryIt: '해 보기',
  carry: '오늘 마음에 담아 갈 말',
  open: '시작하기',
  doneToday: '오늘은 다 했어요',
  doneMark: '완료',
  nextTomorrow: (day) =>
    `${day}일 차는 내일 열려요. 하루 놓쳐도 그대로 기다리고 있어요.`,
  readAhead: (day) => `미리 읽어 봐도 돼요. ${day}일 차를 먼저 해요.`,
  waits: '다음 단계는 내일 다시 와서 해요.',
  allDays: '21일 전체',
  milestones: {
    3: { name: '사흘', line: '4일 차는 내일 열려요.' },
    7: { name: '일주일', line: '2주 남았어요. 8일 차는 내일 열려요.' },
    14: { name: '2주', line: '일주일 남았어요. 15일 차는 내일 열려요.' },
    21: { name: '21일 모두', line: '아래에 나의 계획이 준비됐어요.' },
  },
  pieceIn: (day) =>
    day === 1
      ? '1일 차 완료. 하루를 마칠 때마다 이 사진의 한 조각에 색이 들어와요.'
      : day === 21
        ? '21일 차 완료. 이제 사진 전체에 색이 들어왔어요.'
        : `${day}일 차 완료. 한 조각에 색이 더 들어왔어요.`,
  toGo: (left) => `${left}일 남았어요`,
  winsNone: '위의 버튼으로 버텨 낸 힘든 순간이 여기에 쌓여요.',
  plan: {
    title: '나의 계획',
    empty: '아직 고른 게 없어요.',
    from: (day) => `${day}일 차에서 고르기`,
    keep: '계획을 간직하려면 화면을 캡처해 두세요. 언제든 이날로 다시 와서 봐도 돼요.',
    wins: '내가 해낸 것',
  },
  pickHint: '맞는 걸 모두 눌러 보세요.',
  pickedSaved: '21일 차 계획에 쓰도록 이 휴대폰에 저장했어요.',
  tryHint: '오늘 할 일 하나를 골라 보세요.',
  startOver: '1일 차부터 다시 시작하기',
  startOverAsk: '이 휴대폰에서 이 과정의 체크 표시와 고른 것을 모두 지울까요?',
  startOverYes: '네, 다시 시작할게요',
  cancel: '지금 기록 그대로 두기',
  otherPaths: '다른 과정',
  crumb: '자유',
  invite: {
    eyebrow: '21일, 하루 몇 분',
    cta: '21일 과정 보기',
  },
  mission: '오늘의 미션',
  missionHint: '오늘 이따가 해 보고, 다시 와서 체크해 주세요.',
  missionTick: '했어요',
  missionDone: '미션 완료',
  missionAhead: '이 미션은 그날이 되면 열려요.',
  photoBy: (name) => `사진: ${name}, Pexels`,
  faith: {
    title: '희망의 말',
    prayer: '짧은 기도',
    ask: '기도를 부탁하고 싶은 일이 있나요?',
    askLink: '기도 요청 보내기',
  },
  missionsDone: (count) => `미션 ${count}개 완료`,
  tomorrow: (title) => `내일: ${title}`,
  todayPanel: {
    title: '오늘',
    progress: (count) => `오늘 3개 중 ${count}개 완료`,
    allThree: '오늘 세 가지를 모두 했어요. 내일 또 만나요.',
    checkIn: '체크인하기',
    step: '오늘의 단계',
    openDay: (day) => `${day}일 차 열기`,
    dayDone: (day) => `${day}일 차 완료`,
    missionFirst: '오늘의 단계를 마치면 미션이 열려요.',
    afterAll:
      '21일을 모두 마쳤어요. 체크인은 계속하고, 필요할 때마다 21일 차의 계획을 다시 읽어 보세요.',
  },
  checkIn: {
    change: '오늘 안에는 언제든 바꿀 수 있어요.',
    forgot: '어제 체크인을 깜빡했나요?',
    yesterday: '어제',
    lastDays: '최근 14일',
    yes: '네',
    hard: '힘든 날',
    none: '체크인 안 함',
    neverResets: '이 합계는 절대 줄지 않아요.',
    hardTool: '지금 쓰기',
  },
};
