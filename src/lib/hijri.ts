export interface HijriDateInfo {
  day: number;
  monthNumber: number;
  monthName: string;
  year: number;
  formatted: string;
  gregorianFormatted: string;
  isSeninKamis: boolean;
  isAyyamulBidh: boolean;
  sunnahNotes: string[];
}

export interface HijriDayRow {
  gregorianDate: Date;
  gregorianLabel: string;
  hijriDay: number;
  hijriMonthName: string;
  isToday: boolean;
  tags: string[];
}

const HIJRI_FORMATTER = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
});

const HIJRI_MONTH_NAMES = [
  "Muharram",
  "Safar",
  "Rabiul Awal",
  "Rabiul Akhir",
  "Jumadil Awal",
  "Jumadil Akhir",
  "Rajab",
  "Sya'ban",
  "Ramadan",
  "Syawal",
  "Dzulkaidah",
  "Dzulhijjah",
];

const GREGORIAN_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function extractHijriParts(date: Date): { day: number; month: number; year: number } {
  const parts = HIJRI_FORMATTER.formatToParts(date);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? 1);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 1);
  const year = Number(parts.find((p) => p.type === "year")?.value ?? 1448);
  return { day, month, year };
}

export function getHijriDateInfo(date: Date = new Date()): HijriDateInfo {
  const { day, month, year } = extractHijriParts(date);
  const monthName = HIJRI_MONTH_NAMES[month - 1] ?? `Bulan ${month}`;
  const weekday = date.getDay();
  const isSeninKamis = weekday === 1 || weekday === 4;
  const isAyyamulBidh = day >= 13 && day <= 15 && !(month === 12 && day === 13);

  const sunnahNotes: string[] = [];
  if (weekday === 1) sunnahNotes.push("Puasa Sunnah Senin");
  if (weekday === 4) sunnahNotes.push("Puasa Sunnah Kamis");
  if (isAyyamulBidh) sunnahNotes.push("Puasa Ayyamul Bidh (13–15 Hijriah)");
  if (month === 1 && day === 9) sunnahNotes.push("Puasa Tasu'a (9 Muharram)");
  if (month === 1 && day === 10) sunnahNotes.push("Puasa Asyura (10 Muharram)");
  if (month === 12 && day === 9) sunnahNotes.push("Puasa Arafah (9 Dzulhijjah)");

  return {
    day,
    monthNumber: month,
    monthName,
    year,
    formatted: `${day} ${monthName} ${year} H`,
    gregorianFormatted: GREGORIAN_FORMATTER.format(date),
    isSeninKamis,
    isAyyamulBidh,
    sunnahNotes,
  };
}

export function getUpcomingHijriDays(
  startDate: Date = new Date(),
  totalDays: number = 30
): HijriDayRow[] {
  const rows: HijriDayRow[] = [];
  const base = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  );

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const info = getHijriDateInfo(d);
    rows.push({
      gregorianDate: d,
      gregorianLabel: GREGORIAN_FORMATTER.format(d),
      hijriDay: info.day,
      hijriMonthName: info.monthName,
      isToday: i === 0,
      tags: info.sunnahNotes,
    });
  }

  return rows;
}

export interface CalendarGridCell {
  date: Date;
  gregorianDay: number;
  inCurrentMonth: boolean;
  isToday: boolean;
  hijri: HijriDateInfo;
}

const MONTH_YEAR_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
});

export function formatGregorianMonthYear(year: number, monthIndex: number): string {
  return MONTH_YEAR_FORMATTER.format(new Date(year, monthIndex, 1));
}

export function getCalendarMonthGrid(
  year: number,
  monthIndex: number,
  today: Date = new Date()
): CalendarGridCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startOffset = firstDay.getDay(); // 0 (Min) .. 6 (Sab)
  const gridStart = new Date(year, monthIndex, 1 - startOffset);

  const lastDay = new Date(year, monthIndex + 1, 0);
  const totalCells = startOffset + lastDay.getDate() > 35 ? 42 : 35;

  const todayY = today.getFullYear();
  const todayM = today.getMonth();
  const todayD = today.getDate();

  const cells: CalendarGridCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const d = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i
    );
    cells.push({
      date: d,
      gregorianDay: d.getDate(),
      inCurrentMonth: d.getMonth() === monthIndex && d.getFullYear() === year,
      isToday:
        d.getFullYear() === todayY &&
        d.getMonth() === todayM &&
        d.getDate() === todayD,
      hijri: getHijriDateInfo(d),
    });
  }

  return cells;
}
