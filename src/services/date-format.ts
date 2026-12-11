const timeZone = "Europe/Paris";
const calendarDayFormat = new Intl.DateTimeFormat("en-CA", { timeZone });
const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "short",
  timeZone,
});
const timeFormat = new Intl.DateTimeFormat("fr-FR", {
  timeStyle: "short",
  timeZone,
});
const weekdayFormat = new Intl.DateTimeFormat("fr-FR", {
  timeZone,
  weekday: "long",
});

const getCalendarDay = (date: Date) =>
  Date.parse(calendarDayFormat.format(date));

export const formatDate = (date: Date): string => {
  const daysAgo =
    (getCalendarDay(new Date()) - getCalendarDay(date)) / 86_400_000;
  const time = timeFormat.format(date);

  if (daysAgo === 0) return `Aujourd’hui à ${time}`;
  if (daysAgo === 1) return `Hier à ${time}`;
  if (daysAgo > 1 && daysAgo < 7)
    return `${weekdayFormat.format(date)} dernier à ${time}`;
  return dateFormat.format(date);
};
