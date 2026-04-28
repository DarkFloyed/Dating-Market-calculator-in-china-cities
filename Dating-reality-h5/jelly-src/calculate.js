// 费米估算 —— 核心计算逻辑
function clampRange(min, max) {
  if (min > max) return [max, min];
  return [min, max];
}

function ageRangeRate(min, max) {
  const [low, high] = clampRange(min, max);
  let covered = 0;
  window.BASE.ageBands.forEach((band) => {
    const overlapMin = Math.max(low, band.min);
    const overlapMax = Math.min(high, band.max);
    if (overlapMin <= overlapMax) {
      const span = band.max - band.min + 1;
      const overlapSpan = overlapMax - overlapMin + 1;
      covered += (overlapSpan / span) * band.rate;
    }
  });
  return Math.min(covered, 1);
}

function lookupRate(rules, value) {
  let rate = 1;
  rules.forEach((rule) => {
    if (value >= rule.min) rate = rule.rate;
  });
  return rate;
}

function heightRate(gender, minHeight) {
  const rules = window.BASE.heightRate[gender === '男性' ? 'male' : 'female'];
  let rate = 1;
  rules.forEach((rule) => {
    if (minHeight >= rule.min) rate = rule.rate;
  });
  return rate;
}

window.calculatePopulation = function (input) {
  const B = window.BASE;
  const ageRate = ageRangeRate(input.ageMin, input.ageMax);
  const heightR = heightRate(input.interestedIn, input.heightMin);
  const incomeMin = window.INCOME_STEPS[input.incomeIndex];
  const incomeR = lookupRate(B.incomeRate, incomeMin);
  const eduR = B.educationRate[input.education] ?? 1;
  const smokingR = B.lifestyle.smoking[input.smoking] ?? 1;
  const drinkingR = B.lifestyle.drinking[input.drinking] ?? 1;
  const housingR = B.housing[input.housing] ?? 1;
  const marriageR = B.marriage[input.marriage] ?? 1;
  const childrenR = B.children[input.children] ?? 1;
  const petsR = B.lifestyle.pets[input.pets] ?? 1;
  const looksR = B.looks[input.looks] ?? 1;

  const basePop = B.cityPopulation[input.cityTier];
  const factor = ageRate * heightR * incomeR * eduR * smokingR * drinkingR
    * housingR * marriageR * childrenR * petsR * looksR;

  const estimate = Math.max(0, basePop * factor);
  const range = {
    min: Math.round(estimate * 0.7),
    max: Math.round(estimate * 1.3),
  };

  const reductions = [
    { key: '年龄区间', rate: ageRate, active: !(input.ageMin === 20 && input.ageMax === 40) },
    { key: '身高不低于', rate: heightR, active: input.heightMin > 160 },
    { key: '年薪不低于', rate: incomeR, active: input.incomeIndex > 0 },
    { key: '学历不低于', rate: eduR, active: input.education !== '大专' },
    { key: '是否抽烟', rate: smokingR, active: input.smoking !== '不限' },
    { key: '是否喝酒', rate: drinkingR, active: input.drinking !== '不限' },
    { key: '房产要求', rate: housingR, active: input.housing !== '不限' },
    { key: '婚姻状况', rate: marriageR, active: input.marriage !== '不限' },
    { key: '是否要孩子', rate: childrenR, active: input.children !== '不限' },
    { key: '是否接受宠物', rate: petsR, active: input.pets !== '不限' },
    { key: '颜值要求', rate: looksR, active: input.looks !== '不限' },
  ]
    .filter((item) => item.active)
    .map((item) => ({ ...item, reduce: 1 - item.rate }))
    .sort((a, b) => b.reduce - a.reduce);

  return { range, factor, reductions, basePopulation: basePop };
};

window.formatNumber = function (value) {
  if (value >= 10000) {
    const wan = value / 10000;
    if (wan >= 100) return `${Math.round(wan)}万`;
    return `${wan.toFixed(1)}万`;
  }
  return value.toLocaleString('zh-CN');
};

window.formatRange = function (range) {
  if (range.max < 5) return '极少 (可能 1-5 人)';
  return `${window.formatNumber(range.min)} – ${window.formatNumber(range.max)}`;
};
