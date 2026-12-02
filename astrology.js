'use strict';

const heavenlyStems = '甲乙丙丁戊己庚辛壬癸';
const earthlyBranches = '子丑寅卯辰巳午未申酉戌亥';
const elements = '木火土金水';

// 十二支順の固定蔵干の本気。節入りからの日数で切り替わる人元司令とは別。
const principalHiddenStems = '癸己甲乙戊丙丁己庚辛戊壬';
// 十干順の長生の支。陽干は順行、陰干は逆行。戊・己は丙・丁と同じ配当。
const lifeStageOrigins = '亥午寅酉寅酉巳子申卯';
const lifeStages = ['長生', '沐浴', '冠帯', '建禄', '帝旺', '衰', '病', '死', '墓', '絶', '胎', '養'];
const tenGods = [
  ['比肩', '劫財'],
  ['食神', '傷官'],
  ['偏財', '正財'],
  ['偏官', '正官'],
  ['偏印', '印綬'],
];

function dayPillarBasis(pillar) {
  const [stem, branch] = pillar;
  const stemIndex = heavenlyStems.indexOf(stem);
  const branchIndex = earthlyBranches.indexOf(branch);
  const hiddenStem = principalHiddenStems[branchIndex];
  const hiddenIndex = heavenlyStems.indexOf(hiddenStem);
  const elementIndex = Math.floor(stemIndex / 2);
  const hiddenElementIndex = Math.floor(hiddenIndex / 2);
  const elementDifference = (hiddenElementIndex - elementIndex + 5) % 5;
  const polarityDifference = (stemIndex + hiddenIndex) % 2;
  const origin = earthlyBranches.indexOf(lifeStageOrigins[stemIndex]);
  const direction = stemIndex % 2 === 0 ? 1 : -1;
  const stageIndex = ((branchIndex - origin) * direction + 12) % 12;

  return {
    stem,
    element: elements[elementIndex],
    polarity: stemIndex % 2 === 0 ? '陽' : '陰',
    hiddenStem,
    tenGod: tenGods[elementDifference][polarityDifference],
    lifeStage: lifeStages[stageIndex],
  };
}

const tenGodReadings = [
  {"strength":"自分で考えて選ぶことで、持ち味が出る人。納得したことは、自分の足で進めていけます。","conditions":"まず一人で試せる余白があるとき。途中で気づいたことを誰かに話すと、自分の考えも整理できそう。","interpretation":"自分の判断で進める力"},
  {"strength":"人と関わるなかで、自分の力も引き出される人。刺激を受けると、思いがけない一歩を踏み出せます。","conditions":"仲間とそれぞれのやり方を持ち寄れるとき。役割を最初に決めておくと動きやすそう。","interpretation":"仲間との刺激から生まれる行動力"},
  {"strength":"好きなことを楽しみながら育てる人。その楽しさが、つくったものや話した言葉にもにじみます。","conditions":"面白いと思ったことを、小さく形にできるとき。完成を急がず、まず一つ試してみて。","interpretation":"楽しみながら表現する力"},
  {"strength":"小さな違和感を見逃さず、自分の言葉や形にできる人。細部への目の向け方に個性が出ます。","conditions":"やり方に工夫を加えられるとき。気づいた点を一つに絞ると、伝えたいことが届きやすそう。","interpretation":"違和感を自分の表現に変える力"},
  {"strength":"人や情報の間を行き来し、出会ったものを結びつける人。何気ない会話からもきっかけを拾えます。","conditions":"いくつかの選択肢を試せるとき。気になった相手に、まず短く声をかけてみて。","interpretation":"人や情報をつなぐ力"},
  {"strength":"目の前のものを丁寧に扱い、信頼を積み重ねていく人。約束や段取りが、日々の力になります。","conditions":"手順を決めて少しずつ進められるとき。やったことを記録すると、積み重ねが見えてきそう。","interpretation":"丁寧に積み重ねる力"},
  {"strength":"ここぞという場面で決断し、動き出せる人。やるべきことが見えると、集中が深まります。","conditions":"目標と期限がはっきりしているとき。最初にやることを一つ決めると、勢いを活かせそう。","interpretation":"決断して動く力"},
  {"strength":"任されたことに誠実に向き合う人。基準が共有されていると、周りも安心して力を出せます。","conditions":"役割と判断の基準が見えているとき。迷ったら、最初に交わした約束に立ち返ってみて。","interpretation":"役割を誠実に果たす力"},
  {"strength":"ふと気になったことを掘り下げて、自分なりの見方を育てる人。好きなものをじっくり味わう時間が、次のひらめきにつながりそう。","conditions":"すぐに答えを求められる場面より、自分のペースで考えを巡らせられるとき。思いついたことをひとことメモしておくと、あとから意外なところでつながるかも。","interpretation":"関心を掘り下げて発想する力"},
  {"strength":"教わったことや読んだことを、自分の中でじっくり育てる人。理解したことを丁寧に伝える力もあります。","conditions":"落ち着いて学び、振り返れるとき。覚えたことを自分の言葉で説明すると、理解が深まりそう。","interpretation":"学んだことを自分の中で育てる力"},
];
const stemInterpretations = [
  "まっすぐ伸びる木にたとえ、目標に向かう力を読みます。",
  "しなやかに伸びる草木にたとえ、周りに合わせて伸びる力を読みます。",
  "広く照らす火にたとえ、外へ働きかける力を読みます。",
  "身近なところを照らす灯火にたとえ、関心を深める力を読みます。",
  "どっしりした大地にたとえ、物事を支える力を読みます。",
  "作物を育てる土にたとえ、手をかけて整える力を読みます。",
  "鍛える金属にたとえ、物事を切り開く力を読みます。",
  "磨いて光る金属にたとえ、細部を見定める力を読みます。",
  "大きく流れる水にたとえ、広く動き回る力を読みます。",
  "静かに浸み込む水にたとえ、小さな変化を受け取る力を読みます。",
];
const stageInterpretations = [
  "新しいことが芽吹き、学び始める段階",
  "体験を通して感覚を育てる段階",
  "身につけたことを表に出し始める段階",
  "身につけた力を日々の中で活かす段階",
  "力が充実し、勢いが増す段階",
  "広げた力を整え、経験を活かす段階",
  "外に向ける力が落ち着き、感覚や内面に目が向く段階",
  "ひとつの区切りを迎え、次へ気持ちを切り替える段階",
  "経験を内に蓄え、静かに育てる段階",
  "ひとつの流れが途切れ、新しい方向へ移る段階",
  "新しい可能性が内側に生まれる段階",
  "環境の助けを受けながら、次の芽を育てる段階",
];
const stageAdvice = [
  "最初の一歩は、小さな試し方を見つけると軽くなりそう。",
  "初めてのやり方にも、少しだけ触れてみて。",
  "できたことを一つ、誰かに見せてみてもよさそう。",
  "得意なやり方を日々の習慣にすると続けやすそう。",
  "手応えがあることに、力を一つ集中させてみて。",
  "広げてきたことを振り返ると、次に残したいものが見えそう。",
  "一人で考えたり感じたことを振り返ったりする時間も取ってみて。",
  "ひと区切りつけると、次の一手を選びやすくなりそう。",
  "心に残った経験を、あとで拾えるように書き留めてみて。",
  "慣れた手順を一つ変えると、新しいやり方が見つかりそう。",
  "まだ言葉にならない考えも、メモに残しておいて。",
  "話しやすい相手に途中の考えを聞いてもらってもよさそう。",
];

function readDayPillar(basis) {
  const godIndex = tenGods.flat().indexOf(basis.tenGod);
  const god = tenGodReadings[godIndex];
  const stemIndex = heavenlyStems.indexOf(basis.stem);
  const stageIndex = lifeStages.indexOf(basis.lifeStage);
  return {
    strength: god.strength,
    conditions: god.conditions + stageAdvice[stageIndex],
    stemReason: stemInterpretations[stemIndex],
    godReason: basis.tenGod + 'から、' + god.interpretation + 'を読みます。',
    stageReason: '「' + basis.lifeStage + '」は、' + stageInterpretations[stageIndex] + 'を表します。'
      + (basis.lifeStage === '病' ? '健康状態を示す言葉ではありません。' : ''),
  };
}

const supplementaryReadings = [
  ['自分で進め方を決められる環境で力が出やすそう。','自分の考えを持つ人として印象に残りそう。'],
  ['互いのやり方を持ち寄れるチームで刺激を受けそう。','仲間と関わるなかで行動力が伝わりそう。'],
  ['楽しみながらつくる仕事で持ち味が出そう。','親しみやすさや、楽しむ姿勢が伝わりそう。'],
  ['言葉や表現にひと工夫できる環境で力が出そう。','細かな違いに気づく感性が人の目に留まりそう。'],
  ['人や情報が行き交う場所で、新しい縁を結べそう。','声をかけやすく、人をつなぐ印象を持たれそう。'],
  ['段取りを組み、成果を積み重ねる場面で力が出そう。','丁寧な対応や約束を守る姿勢が伝わりそう。'],
  ['決断してすぐに動ける場面で持ち味が出そう。','必要なときに頼れる、行動の早い人と映りそう。'],
  ['役割や目標が明確な環境で力が出やすそう。','誠実さや落ち着きが、初対面でも伝わりそう。'],
  ['気になることを掘り下げ、独自の工夫を試せそう。','ものの見方や発想の面白さが印象に残りそう。'],
  ['学んだことを整理し、周りに伝える場で力が出そう。','物事を丁寧に受け止める姿勢が伝わりそう。'],
];

function supplementaryPillars(dateInfo, dayStem) {
  const yearIndex = ((dateInfo.year - 4) % 60 + 60) % 60;
  const yearStemIndex = yearIndex % 10;
  const monthStemIndex = ((yearStemIndex % 5) * 2 + 2 + dateInfo.monthIndex) % 10;
  const monthBranchIndex = (dateInfo.monthIndex + 2) % 12;
  const dayIndex = heavenlyStems.indexOf(dayStem);
  const makeReading = (stemIndex, branchIndex, readingIndex) => {
    const elementDifference = (Math.floor(stemIndex / 2) - Math.floor(dayIndex / 2) + 5) % 5;
    const polarityDifference = (stemIndex + dayIndex) % 2;
    return {
      pillar: heavenlyStems[stemIndex] + earthlyBranches[branchIndex],
      tenGod: tenGods[elementDifference][polarityDifference],
      text: supplementaryReadings[elementDifference * 2 + polarityDifference][readingIndex],
    };
  };
  return {
    month: makeReading(monthStemIndex, monthBranchIndex, 0),
    year: makeReading(yearStemIndex, yearIndex % 12, 1),
  };
}

const elementPairReadings = {
  同じ五行: ['似た感覚を持ちやすく、好みやこだわりを共有すると距離が縮まりそう。','似ているところがあっても、相手も同じ気持ちだと決めつけずに聞いてみて。'],
  相生: ['片方の得意なことが、もう片方の力を自然に引き出しそう。','支える役がいつも片方に偏っていたら、「今は何を手伝ってほしい？」と確かめてみて。'],
  相剋: ['違う見方があるからこそ、一人では気づきにくい選択肢が見つかりそう。','意見が割れたときは、結論を急ぐ前に、お互いが何を大事にしているか一つずつ話してみて。'],
};
const branchPairReadings = {
  同じ日支: '慣れ親しんだ過ごし方に、共通点を見つけやすそう。',
  六合: '二人で小さな習慣を作ると、息が合いやすそう。',
  六冲: '動くタイミングが違ったら、相手のペースも聞いてみて。',
};
const sixBranchPairs = ['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未'];

function readCompatibility(first, second) {
  const [firstStem, firstBranch] = first;
  const [secondStem, secondBranch] = second;
  const firstElement = Math.floor(heavenlyStems.indexOf(firstStem) / 2);
  const secondElement = Math.floor(heavenlyStems.indexOf(secondStem) / 2);
  const distance = Math.abs(firstElement - secondElement);
  const relation = distance === 0 ? '同じ五行' : distance === 1 || distance === 4 ? '相生' : '相剋';
  const [strength, advice] = elementPairReadings[relation];
  const branchDistance = Math.abs(earthlyBranches.indexOf(firstBranch) - earthlyBranches.indexOf(secondBranch));
  let branchRelation = '';
  if (branchDistance === 0) branchRelation = '同じ日支';
  else if (branchDistance === 6) branchRelation = '六冲';
  else if (sixBranchPairs.some(pair => pair.includes(firstBranch) && pair.includes(secondBranch))) branchRelation = '六合';

  return {
    strength: strength + (branchRelation && branchRelation !== '六冲' ? branchPairReadings[branchRelation] : ''),
    advice: advice + (branchRelation === '六冲' ? branchPairReadings[branchRelation] : ''),
    elements: '日干の五行は ' + elements[firstElement] + 'と' + elements[secondElement] + '（' + relation + '）。',
    branches: '日支は ' + firstBranch + 'と' + secondBranch + (branchRelation ? '（' + branchRelation + '）' : '') + '。',
  };
}
