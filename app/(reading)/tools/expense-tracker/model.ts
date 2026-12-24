// Pure model, constants and localStorage helpers for the fixed-expense tracker tool.

export type Cycle = "monthly" | "quarterly" | "half-yearly" | "yearly";

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: string;
  dayOfMonth: number;
  cycle: Cycle;
  startMonth: string; // YYYY-MM
  durationMonths: number;
  note: string;
  /** 是否关联发薪日：true 时实际扣款日 = 发薪日 + offsetDays */
  linkedToPayday?: boolean;
  /** 相对发薪日的偏移天数，0 = 发薪日当天，负数 = 发薪日后 N 天扣款（如信用卡发薪后还款），正数 = 发薪前 N 天预扣 */
  paydayOffset?: number;
}

export interface Settings {
  paydays: number[]; // 每月发薪日（1-31），可多个（如 15、25）
}

export type ViewTab = "calendar" | "list" | "summary" | "all";

const STORAGE_KEY = "expense_tracker_v1";
const VIEW_KEY = "expense_tracker_view";
const SETTINGS_KEY = "expense_tracker_settings";

export const CYCLE_LABELS: Record<Cycle, string> = {
  monthly: "每月",
  quarterly: "每季度",
  "half-yearly": "每半年",
  yearly: "每年",
};

const DEFAULT_CATEGORY_COLORS: Record<string, { bg: string; dot: string; text: string }> = {
  住房: {
    bg: "bg-blue-100 dark:bg-blue-500/25",
    dot: "bg-blue-600 dark:bg-blue-300",
    text: "text-blue-900 dark:text-blue-100",
  },
  交通: {
    bg: "bg-emerald-100 dark:bg-emerald-500/25",
    dot: "bg-emerald-600 dark:bg-emerald-300",
    text: "text-emerald-900 dark:text-emerald-100",
  },
  通讯: {
    bg: "bg-amber-100 dark:bg-amber-500/25",
    dot: "bg-amber-600 dark:bg-amber-300",
    text: "text-amber-900 dark:text-amber-100",
  },
  订阅: {
    bg: "bg-pink-100 dark:bg-pink-500/25",
    dot: "bg-pink-600 dark:bg-pink-300",
    text: "text-pink-900 dark:text-pink-100",
  },
  保险: {
    bg: "bg-indigo-100 dark:bg-indigo-500/25",
    dot: "bg-indigo-600 dark:bg-indigo-300",
    text: "text-indigo-900 dark:text-indigo-100",
  },
  教育: {
    bg: "bg-orange-100 dark:bg-orange-500/25",
    dot: "bg-orange-600 dark:bg-orange-300",
    text: "text-orange-900 dark:text-orange-100",
  },
  其他: {
    bg: "bg-slate-200 dark:bg-slate-500/25",
    dot: "bg-slate-600 dark:bg-slate-300",
    text: "text-slate-900 dark:text-slate-100",
  },
};

const FALLBACK_PALETTE: { bg: string; dot: string; text: string }[] = [
  {
    bg: "bg-cyan-100 dark:bg-cyan-500/25",
    dot: "bg-cyan-600 dark:bg-cyan-300",
    text: "text-cyan-900 dark:text-cyan-100",
  },
  {
    bg: "bg-teal-100 dark:bg-teal-500/25",
    dot: "bg-teal-600 dark:bg-teal-300",
    text: "text-teal-900 dark:text-teal-100",
  },
  {
    bg: "bg-rose-100 dark:bg-rose-500/25",
    dot: "bg-rose-600 dark:bg-rose-300",
    text: "text-rose-900 dark:text-rose-100",
  },
  {
    bg: "bg-fuchsia-100 dark:bg-fuchsia-500/25",
    dot: "bg-fuchsia-600 dark:bg-fuchsia-300",
    text: "text-fuchsia-900 dark:text-fuchsia-100",
  },
  {
    bg: "bg-lime-100 dark:bg-lime-500/25",
    dot: "bg-lime-600 dark:bg-lime-300",
    text: "text-lime-900 dark:text-lime-100",
  },
  {
    bg: "bg-violet-100 dark:bg-violet-500/25",
    dot: "bg-violet-600 dark:bg-violet-300",
    text: "text-violet-900 dark:text-violet-100",
  },
  {
    bg: "bg-sky-100 dark:bg-sky-500/25",
    dot: "bg-sky-600 dark:bg-sky-300",
    text: "text-sky-900 dark:text-sky-100",
  },
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function colorOf(category: string) {
  return (
    DEFAULT_CATEGORY_COLORS[category] ??
    FALLBACK_PALETTE[hashString(category) % FALLBACK_PALETTE.length]
  );
}

// ============ 纯算法 ============

export function addMonths(ym: string, n: number): string {
  const [yStr, mStr] = ym.split("-");
  let y = parseInt(yStr, 10);
  let m = parseInt(mStr, 10) + n;
  while (m > 12) {
    m -= 12;
    y += 1;
  }
  while (m < 1) {
    m += 12;
    y -= 1;
  }
  return `${y}-${String(m).padStart(2, "0")}`;
}

export function endMonthOf(exp: Expense): string {
  return addMonths(exp.startMonth, exp.durationMonths - 1);
}

export function compareYm(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

function isActiveInMonth(exp: Expense, ym: string): boolean {
  const end = endMonthOf(exp);
  return compareYm(exp.startMonth, ym) <= 0 && compareYm(ym, end) <= 0;
}

export function shouldOccurInMonth(exp: Expense, ym: string): boolean {
  if (!isActiveInMonth(exp, ym)) return false;
  const monthOfYm = parseInt(ym.split("-")[1], 10);
  const monthOfStart = parseInt(exp.startMonth.split("-")[1], 10);
  switch (exp.cycle) {
    case "monthly":
      return true;
    case "quarterly":
      return (monthOfYm - monthOfStart + 12) % 3 === 0;
    case "half-yearly":
      return (monthOfYm - monthOfStart + 12) % 6 === 0;
    case "yearly":
      return monthOfYm === monthOfStart;
    default:
      return false;
  }
}

/**
 * 计算支出在某个月的实际扣款日（1-月末），关联发薪日时 = 发薪日 + offset 后的有效日。
 * 未关联发薪日时返回 exp.dayOfMonth；超过月末则钳到月末（如 31 号在 2 月扣月末），保证每月都有扣款日。
 */
export function actualChargeDay(exp: Expense, ym: string, paydays: number[]): number | null {
  const dim = daysInMonth(ym);
  if (exp.linkedToPayday && paydays.length > 0) {
    // 选最近的发薪日（按月固定偏移）
    const offset = exp.paydayOffset ?? 0;
    // 优先用偏移后仍在本月内的发薪日；若都越过月末则取最后一个发薪日 + offset
    const candidates = paydays
      .map((p) => p + offset)
      .filter((d) => d >= 1 && d <= dim)
      .sort((a, b) => a - b);
    if (candidates.length > 0) return candidates[0];
    // 偏移后越界：退回 exp.dayOfMonth；超过月末则扣到月末
    return Math.min(Math.max(exp.dayOfMonth, 1), dim);
  }
  return Math.min(Math.max(exp.dayOfMonth, 1), dim);
}

/** 支出在 ym 月是否会发生扣款（周期匹配且本月存在有效扣款日） */
export function willChargeInMonth(exp: Expense, ym: string, paydays: number[]): boolean {
  if (!shouldOccurInMonth(exp, ym)) return false;
  return actualChargeDay(exp, ym, paydays) !== null;
}

/** 判断 ymd 是否为某月任一发薪日（按有效日修正） */
export function isPayday(ymd: string, paydays: number[]): boolean {
  if (paydays.length === 0) return false;
  const [, , dStr] = ymd.split("-");
  const d = parseInt(dStr, 10);
  return paydays.includes(d);
}

export function daysInMonth(ym: string): number {
  const [yStr, mStr] = ym.split("-");
  const y = parseInt(yStr, 10);
  const m = parseInt(mStr, 10);
  return new Date(y, m, 0).getDate();
}

export function ymToDate(ym: string): Date {
  const [yStr, mStr] = ym.split("-");
  return new Date(parseInt(yStr, 10), parseInt(mStr, 10) - 1, 1);
}

export function formatYMD(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function formatYM(ym: string): string {
  const [y, m] = ym.split("-");
  return `${y} 年 ${parseInt(m, 10)} 月`;
}

export function formatAmount(n: number): string {
  return `¥${Math.round(n).toLocaleString("zh-CN")}`;
}

export function genId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function todayYm(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function todayYmd(): string {
  return formatYMD(new Date());
}

export function weekdayZh(d: Date): string {
  return ["日", "一", "二", "三", "四", "五", "六"][d.getDay()];
}

/** Categories ordered by usage frequency (descending), then by first appearance. */
export function getCategoriesByFrequency(expenses: Expense[]): string[] {
  const counts = new Map<string, number>();
  const order: string[] = [];
  for (const e of expenses) {
    if (!counts.has(e.category)) order.push(e.category);
    counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
  }
  return order.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0));
}

// ============ localStorage ============

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidExpense);
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function isValidExpense(x: unknown): x is Expense {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.name === "string" &&
    typeof o.amount === "number" &&
    typeof o.category === "string" &&
    typeof o.dayOfMonth === "number" &&
    typeof o.startMonth === "string" &&
    typeof o.durationMonths === "number" &&
    typeof o.note === "string" &&
    ["monthly", "quarterly", "half-yearly", "yearly"].includes(o.cycle as string)
  );
}

export function loadSettings(): Settings {
  if (typeof window === "undefined") return { paydays: [] };
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { paydays: [] };
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed?.paydays) ? parsed.paydays : [];
    const valid = list.filter(
      (n: unknown) => typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 31,
    );
    return { paydays: Array.from(new Set(valid as number[])).sort((a, b) => a - b) };
  } catch {
    return { paydays: [] };
  }
}

export function saveSettings(s: Settings) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

export function loadView(): ViewTab {
  if (typeof window === "undefined") return "calendar";
  const v = window.localStorage.getItem(VIEW_KEY);
  if (v === "calendar" || v === "list" || v === "summary" || v === "all") return v;
  return "calendar";
}

export function saveView(v: ViewTab) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(VIEW_KEY, v);
}
