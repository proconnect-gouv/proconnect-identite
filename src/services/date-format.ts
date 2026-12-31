const timeZone = "Europe/Paris";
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
  date.toTemporalInstant().toZonedDateTimeISO(timeZone).toPlainDate();

export const formatDateTime = (date: Date): string =>
  `${dateFormat.format(date)} à ${timeFormat.format(date)} (heure de Paris)`;

export const formatDate = (date: Date): string => {
  const daysAgo = getCalendarDay(date).until(getCalendarDay(new Date())).days;
  const time = timeFormat.format(date);

  if (daysAgo === 0) return `Aujourd’hui à ${time}`;
  if (daysAgo === 1) return `Hier à ${time}`;
  if (daysAgo > 1 && daysAgo < 7)
    return `${weekdayFormat.format(date)} dernier à ${time}`;
  return dateFormat.format(date);
};
