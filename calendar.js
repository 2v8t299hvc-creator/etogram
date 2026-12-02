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
