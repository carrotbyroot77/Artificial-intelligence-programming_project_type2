// 판결 규칙(순수 함수)과 문구

export const QUESTIONS = [
  { key: 'need', label: '필요', text: '피고, 이 물건이 없으면 당장 무슨 일이 생깁니까?',
    options: ['아무 일도 없습니다', '조금 불편합니다', '일상이 멈춥니다'] },
  { key: 'dup', label: '중복', text: '집에 비슷한 물건이 이미 있습니까?',
    options: ['있고 멀쩡합니다', '있지만 낡았습니다', '없습니다'] },
  { key: 'use', label: '사용', text: '한 달 뒤 이 물건은 어디에 있겠습니까?',
    options: ['서랍 속', '가끔 꺼내 씁니다', '매일 손에 있습니다'] },
  { key: 'aging', label: '숙성', text: '이 물건을 언제부터 알고 지냈습니까?',
    options: ['방금 만났습니다', '며칠 됐습니다', '한 달 넘게 지켜봤습니다'] },
  { key: 'wallet', label: '지갑', text: '결제 후 통장 잔고를 볼 자신이 있습니까?',
    options: ['못 봅니다', '실눈 뜨고 봅니다', '당당합니다'] },
];

// 질문 인덱스: need 0, dup 1, use 2, aging 3, wallet 4
const KEYS = QUESTIONS.map((q) => q.key);
const WEAK_ORDER = ['wallet', 'aging', 'dup', 'need', 'use'];
const STRONG_ORDER = ['need', 'use', 'aging', 'dup', 'wallet'];

export function judge(answers) {
  const score = answers.reduce((a, b) => a + b, 0);
  const byKey = (k) => answers[KEYS.indexOf(k)];

  let verdict = score >= 7 ? 'allow' : score >= 4 ? 'hold' : 'reject';
  if (verdict === 'allow' && (byKey('aging') === 0 || byKey('wallet') === 0)) {
    verdict = 'hold';
  }

  const min = Math.min(...answers);
  const max = Math.max(...answers);
  const weakest = WEAK_ORDER.find((k) => byKey(k) === min);
  const strongest = STRONG_ORDER.find((k) => byKey(k) === max);
  return { score, verdict, weakest, strongest };
}

export const ORDERS = {
  allow: '피고의 구매를 허가한다.',
  hold: '피고의 구매를 24시간 보류한다.',
  reject: '피고의 구매 청구를 기각한다.',
};

export const STAMPS = { allow: '허가', hold: '보류', reject: '기각' };

export const REASONS_NEGATIVE = {
  need: '피고는 이 물건 없이도 일상이 무사히 굴러감을 스스로 인정하였다.',
  dup: '피고의 집에는 같은 역할을 하는 물건이 이미 근무 중이다.',
  use: '이 물건은 한 달 안에 서랍으로 발령 날 가능성이 높다.',
  aging: '피고와 이 물건은 아직 서로를 충분히 알지 못한다. 설렘과 필요는 구별되어야 한다.',
  wallet: '피고는 결제 후 통장 잔고를 똑바로 바라볼 자신이 없다고 진술하였다.',
};

export const REASONS_POSITIVE = {
  need: '이 물건이 없으면 피고의 일상이 멈춘다는 점이 인정된다.',
  dup: '피고의 집에는 이 물건을 대신할 것이 없다.',
  use: '이 물건은 매일 피고의 손에 있을 것으로 보인다.',
  aging: '피고는 한 달 넘게 이 물건을 지켜보았다. 충동이 아니라 숙고다.',
  wallet: '피고는 결제 후에도 통장 앞에 당당하다.',
};

export const CLOSINGS = {
  allow: ['당당하게 결제하십시오.', '이 소비는 무죄입니다.', '택배를 기다릴 자격이 인정됩니다.'],
  hold: ['하루 뒤에도 생각나면 다시 오십시오.', '장바구니에서 하룻밤 재우십시오.', '내일의 피고에게 판단을 넘깁니다.'],
  reject: ['장바구니를 비우고 귀가하십시오.', '이 돈은 미래의 피고가 감사히 쓰겠습니다.', '결제 창을 닫으십시오. 이상입니다.'],
};

export function reasonFor({ verdict, weakest, strongest }) {
  return verdict === 'allow' ? REASONS_POSITIVE[strongest] : REASONS_NEGATIVE[weakest];
}

export function pickClosing(verdict) {
  const list = CLOSINGS[verdict];
  return list[Math.floor(Math.random() * list.length)];
}
