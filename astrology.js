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
