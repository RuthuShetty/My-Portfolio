const MS_PER_DAY = 86_400_000;

/**
 * Convert local calendar (year, month 1-12, day 1-31) to integer UTC day index
 * so elapsed-day differences are immune to Daylight Saving Time shifts and timezones.
 */
function toDayIndex(year, month, day) {
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

/**
 * Calculate current trainer level (age) and days elapsed since the latest
 * local birthday checkpoint (February 2nd), handling leap years accurately.
 */
export function calculateLevelProgress(birthDate, now = new Date()) {
  const birthYear = birthDate.year;
  const birthMonth = birthDate.month;
  const birthDay = birthDate.day;

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  const hasPassedBirthdayThisYear =
    currentMonth > birthMonth ||
    (currentMonth === birthMonth && currentDay >= birthDay);

  const lastBirthdayYear = hasPassedBirthdayThisYear ? currentYear : currentYear - 1;
  const nextBirthdayYear = lastBirthdayYear + 1;

  const level = Math.max(0, lastBirthdayYear - birthYear);

  const todayIdx = toDayIndex(currentYear, currentMonth, currentDay);
  const lastBirthdayIdx = toDayIndex(lastBirthdayYear, birthMonth, birthDay);
  const nextBirthdayIdx = toDayIndex(nextBirthdayYear, birthMonth, birthDay);

  const elapsedDays = Math.max(0, todayIdx - lastBirthdayIdx);
  const totalDays = Math.max(1, nextBirthdayIdx - lastBirthdayIdx);
  const percentage = Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));

  return {
    level,
    elapsedDays,
    totalDays,
    percentage,
    localDateKey: `${currentYear}-${currentMonth}-${currentDay}`,
  };
}
