
export function generateCalendarMatrix(targetDate) {
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDayIndex = firstDay.getDay(); // 0 = Sunday
  const totalDays = lastDay.getDate();

  const weeks = [];
  let week = [];

  
  for (let i = 0; i < startDayIndex; i++) {
    week.push({ date: null });
  }

  for (let d = 1; d <= totalDays; d++) {
    week.push({ date: new Date(year, month, d) });

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  
  while (week.length > 0 && week.length < 7) {
    week.push({ date: null });
  }

  if (week.length) weeks.push(week);

  return weeks;
}
