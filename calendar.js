function dayType(year, month, date) {
  if (![year, month, date].every(Number.isInteger) || year < 1 || year > 9999) {
    throw new RangeError('生年月日を確認してください。');
  }
  const day = new Date(0);
  day.setUTCFullYear(year, month - 1, date);
  if (day.getUTCFullYear() !== year || day.getUTCMonth() !== month - 1 || day.getUTCDate() !== date) {
    throw new RangeError('存在する日付を入力してください。');
  }
  const elapsed = (day.getTime() - Date.UTC(2024, 0, 1)) / 86400000;
  return ((elapsed % 60) + 60) % 60;
}

const solarMonthTerms = [
  [2, 4, 315, '立春'], [3, 6, 345, '啓蟄'], [4, 5, 15, '清明'],
  [5, 6, 45, '立夏'], [6, 6, 75, '芒種'], [7, 7, 105, '小暑'],
  [8, 8, 135, '立秋'], [9, 8, 165, '白露'], [10, 8, 195, '寒露'],
  [11, 7, 225, '立冬'], [12, 7, 255, '大雪'], [1, 6, 285, '小寒'],
];

function apparentSolarLongitude(time) {
  // Low-precision apparent solar longitude (Meeus), with TT approximated by UTC.
  const t = (time - Date.UTC(2000, 0, 1, 12)) / (36525 * 86400000);
  const mean = 280.46646 + t * (36000.76983 + 0.0003032 * t);
  const anomaly = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const sin = degrees => Math.sin(degrees * Math.PI / 180);
  const center = (1.914602 - t * (0.004817 + 0.000014 * t)) * sin(anomaly)
    + (0.019993 - 0.000101 * t) * sin(2 * anomaly) + 0.000289 * sin(3 * anomaly);
  return mean + center - 0.00569 - 0.00478 * sin(125.04 - 1934.136 * t);
}

function solarMonthBoundary(year, index) {
  const [month, date, longitude] = solarMonthTerms[index];
  const estimate = Date.UTC(year, month - 1, date);
  let start = estimate - 5 * 86400000;
  let end = estimate + 5 * 86400000;
  while (end - start > 60000) {
    const middle = (start + end) / 2;
    const difference = ((apparentSolarLongitude(middle) - longitude + 180) % 360 + 360) % 360 - 180;
    if (difference < 0) start = middle;
    else end = middle;
  }
  return (start + end) / 2;
}

function solarPillarDates(year, month, date) {
  if (year < 1900 || year > 2100) return null;
  const hour = 3600000;
  const start = Date.UTC(year, month - 1, date) - 9 * hour;
  const end = start + 24 * hour;
  const index = (month + 10) % 12;
  const boundary = solarMonthBoundary(year, index);
  const after = { year: month === 1 ? year - 1 : year, monthIndex: index };
  const before = {
    year: month <= 2 ? year - 1 : year,
    monthIndex: (index + 11) % 12,
  };
  // Include both possibilities when the approximate boundary nears either midnight.
  if (boundary + hour < start) return { after };
  if (boundary - hour >= end) return { before };
  return { before, after, term: solarMonthTerms[index][3] };
}
