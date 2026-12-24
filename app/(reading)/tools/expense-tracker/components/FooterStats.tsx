"use client";

import { Coins } from "lucide-react";
import {
  actualChargeDay,
  addMonths,
  formatAmount,
  formatYMD,
  isPayday,
  shouldOccurInMonth,
  todayYm,
  weekdayZh,
  willChargeInMonth,
} from "../model";
import type { Expense } from "../model";

export function FooterStats({ expenses, paydays }: { expenses: Expense[]; paydays: number[] }) {
  const ym = todayYm();
  let monthTotal = 0;
  let monthCount = 0;
  for (const e of expenses) {
    if (willChargeInMonth(e, ym, paydays)) {
      monthTotal += e.amount;
      monthCount += 1;
    }
  }

  // 本年累计：未来 12 个月内每月汇总（从本月起）
  let yearTotal = 0;
  for (let i = 0; i < 12; i++) {
    const mo = addMonths(ym, i);
    yearTotal += expenses
      .filter((e) => willChargeInMonth(e, mo, paydays))
      .reduce((s, e) => s + e.amount, 0);
  }

  // 本年（自然年）已发生的累计：1 月到现在
  const [yNum] = ym.split("-");
  let calendarYearTotal = 0;
  for (let m = 1; m <= parseInt(ym.split("-")[1], 10); m++) {
    const mo = `${yNum}-${String(m).padStart(2, "0")}`;
    calendarYearTotal += expenses
      .filter((e) => willChargeInMonth(e, mo, paydays))
      .reduce((s, e) => s + e.amount, 0);
  }

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="text-muted-foreground mb-1">本月合计</div>
        <div className="text-xl font-bold">
          {formatAmount(monthTotal)}{" "}
          <span className="text-sm font-normal text-muted-foreground">({monthCount} 笔)</span>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="text-muted-foreground mb-1">本年累计（自然年）</div>
        <div className="text-xl font-bold">{formatAmount(calendarYearTotal)}</div>
      </div>
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="text-muted-foreground mb-1">未来 12 个月累计</div>
        <div className="text-xl font-bold">{formatAmount(yearTotal)}</div>
      </div>
      <NextPaydayCard expenses={expenses} paydays={paydays} />
    </div>
  );
}

function NextPaydayCard({ expenses, paydays }: { expenses: Expense[]; paydays: number[] }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 找下一个发薪日：从今天起到未来 60 天内最近的一个
  let nextYmd: string | null = null;
  let daysUntil = Infinity;
  if (paydays.length > 0) {
    for (let i = 0; i < 60; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const ymd = formatYMD(d);
      if (isPayday(ymd, paydays)) {
        nextYmd = ymd;
        daysUntil = i;
        break;
      }
    }
  }

  if (!nextYmd) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="text-muted-foreground mb-1">距离下一个发薪日</div>
        <div className="text-xl font-bold text-muted-foreground">未设置</div>
        <div className="text-xs text-muted-foreground mt-1">在顶部"发薪日"中配置 1-31 号</div>
      </div>
    );
  }

  // 统计 [今天, nextYmd) 区间内的支出卡片
  const todayStr = formatYMD(today);
  const [tY, tM] = [parseInt(todayStr.slice(0, 4), 10), parseInt(todayStr.slice(5, 7), 10)];
  const [nY, nM] = nextYmd.split("-").map(Number);
  const charges: { exp: Expense; chargeYmd: string }[] = [];
  let cy = tY;
  let cm = tM;
  while (true) {
    const cellYm = `${cy}-${String(cm).padStart(2, "0")}`;
    for (const e of expenses) {
      if (!shouldOccurInMonth(e, cellYm)) continue;
      const chargeDay = actualChargeDay(e, cellYm, paydays);
      if (chargeDay === null) continue;
      const chargeYmd = `${cellYm}-${String(chargeDay).padStart(2, "0")}`;
      if (chargeYmd >= todayStr && chargeYmd < nextYmd) {
        charges.push({ exp: e, chargeYmd });
      }
    }
    if (cy === nY && cm === nM) break;
    cm += 1;
    if (cm > 12) {
      cm = 1;
      cy += 1;
    }
  }
  const upcomingCount = new Set(charges.map((c) => c.exp.id)).size;
  const upcomingTotal = charges.reduce((s, c) => s + c.exp.amount, 0);

  const dayLabel = daysUntil === 0 ? "就是今天" : `还有 ${daysUntil} 天`;

  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-emerald-500/70 dark:border-emerald-500/60 bg-gradient-to-br from-emerald-50 to-emerald-100/70 dark:from-emerald-950 dark:via-emerald-900/80 dark:to-emerald-950 p-4 shadow-xs dark:shadow-[0_0_0_1px_rgba(16,185,129,0.15),0_8px_24px_-8px_rgba(16,185,129,0.25)]">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-500/10 dark:bg-emerald-400/10 blur-2xl pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-1">
          <span className="text-emerald-700 dark:text-emerald-300 font-medium text-sm">
            距离下一个发薪日
          </span>
          <Coins className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-100 tabular-nums tracking-tight">
          {dayLabel}
        </div>
        <div className="text-xs text-emerald-700/80 dark:text-emerald-300/80 mt-1">
          {nextYmd} 周{weekdayZh(new Date(nextYmd))}
        </div>
        <div className="mt-3 pt-3 border-t border-emerald-300/60 dark:border-emerald-400/20">
          <div className="text-xs text-emerald-700/80 dark:text-emerald-300/80">发薪前需支出</div>
          <div className="text-base font-semibold tabular-nums text-emerald-900 dark:text-white">
            {upcomingCount} 张卡片 · {formatAmount(upcomingTotal)}
          </div>
        </div>
      </div>
    </div>
  );
}
