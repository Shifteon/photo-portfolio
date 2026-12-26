const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatPoemDate(dateStr: string): string {
  const match = /^(\d{4})-(\d{2})/.exec(dateStr);
  if (!match) return dateStr;

  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const month = MONTH_NAMES[monthIndex];

  return month ? `${month} ${year}` : dateStr;
}
