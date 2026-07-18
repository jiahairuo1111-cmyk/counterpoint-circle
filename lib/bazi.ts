import { Solar } from "lunar-javascript";

export type Element = "木" | "火" | "土" | "金" | "水";
export type DayBoundary = "midnight" | "zi-hour";

export type Chart = {
  pillars: string[];
  elements: Record<Element, number>;
  lunar: string;
  dayMaster: string;
  dayBoundary: DayBoundary;
  conventionSensitive: boolean;
};

const stem: Record<string, Element> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

const branch: Record<string, Element> = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 辰: "土", 戌: "土",
  丑: "土", 未: "土", 申: "金", 酉: "金", 亥: "水", 子: "水",
};

export function calculateBazi(
  date: string,
  time: string,
  dayBoundary: DayBoundary = "midnight",
): Chart {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const lunar = Solar.fromYmdHms(year, month, day, hour, minute, 0).getLunar();
  const eight = lunar.getEightChar();

  // Sect 2 treats 00:00 as the civil-day boundary; sect 1 uses 23:00 (子初).
  eight.setSect(dayBoundary === "zi-hour" ? 1 : 2);

  const pillars = [eight.getYear(), eight.getMonth(), eight.getDay(), eight.getTime()];
  const elements: Record<Element, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  pillars.forEach((pillar) => {
    elements[stem[pillar[0]]] += 1;
    elements[branch[pillar[1]]] += 1;
  });

  return {
    pillars,
    elements,
    lunar: lunar.toString(),
    dayMaster: pillars[2][0],
    dayBoundary,
    conventionSensitive: hour === 23,
  };
}
