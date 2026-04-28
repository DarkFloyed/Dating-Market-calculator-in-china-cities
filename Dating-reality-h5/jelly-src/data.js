// 算法基础数据 —— 直接从原 App.jsx 移植
window.BASE = {
  cityPopulation: {
    '一线城市': 1800000,
    '新一线城市': 1200000,
    '二线及以下': 800000,
  },
  ageBands: [
    { min: 20, max: 24, rate: 0.10 },
    { min: 25, max: 35, rate: 0.15 },
    { min: 36, max: 40, rate: 0.07 },
  ],
  heightRate: {
    male: [
      { min: 160, rate: 0.70 },
      { min: 165, rate: 0.55 },
      { min: 170, rate: 0.40 },
      { min: 175, rate: 0.22 },
      { min: 180, rate: 0.10 },
    ],
    female: [
      { min: 160, rate: 0.50 },
      { min: 165, rate: 0.20 },
      { min: 170, rate: 0.05 },
      { min: 175, rate: 0.02 },
      { min: 180, rate: 0.01 },
    ],
  },
  educationRate: {
    '大专': 0.45,
    '本科': 0.25,
    '硕士': 0.08,
    '博士': 0.02,
  },
  incomeRate: [
    { min: 5, rate: 0.70 },
    { min: 10, rate: 0.50 },
    { min: 20, rate: 0.30 },
    { min: 30, rate: 0.20 },
    { min: 60, rate: 0.10 },
    { min: 100, rate: 0.05 },
    { min: 200, rate: 0.02 },
  ],
  lifestyle: {
    smoking: { '不限': 1, '偶尔可以': 0.70, '完全不抽': 0.55 },
    drinking: { '不限': 1, '偶尔可以': 0.65, '完全不喝': 0.50 },
    pets: { '不限': 1, '喜欢猫': 0.30, '喜欢狗': 0.30, '不接受': 0.40 },
  },
  marriage: { '不限': 1, '无婚史': 0.35 },
  children: { '不限': 1, '要孩子': 0.70, '丁克': 0.30 },
  housing: {
    '不限': 1,
    '必须有房': 0.25,
    '有能力买房或共同买房': 0.50,
  },
  looks: { '不限': 1, '顺眼即可': 0.60, '明显好看': 0.20 },
};

window.INCOME_STEPS = [5, 10, 20, 30, 60, 100, 200];
window.INCOME_LABELS = [
  '5万及以下',
  '5-10万',
  '10-20万',
  '20-30万',
  '30-60万',
  '60-100万',
  '100万及以上',
];

window.DEFAULT_INPUT = {
  cityTier: '一线城市',
  interestedIn: '女性',
  ageMin: 20,
  ageMax: 35,
  incomeIndex: 0,
  education: '大专',
  heightMin: 160,
  housing: '不限',
  children: '不限',
  pets: '不限',
  marriage: '不限',
  smoking: '不限',
  drinking: '不限',
  looks: '不限',
};
