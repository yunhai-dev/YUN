"use client";

import { useMemo } from "react";
import { Coins } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CYCLE_LABELS,
  actualChargeDay,
  colorOf,
  formatAmount,
  formatYMD,
  isPayday,
  shouldOccurInMonth,
  weekdayZh,
} from "../model";
import type { Expense } from "../model";

export function List30View({ expenses, paydays }: { expenses: Expense[]; paydays: number[] }) {
  const today = new Date();
  const days: { ymd: string; date: Date }[] = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    days.push({ ymd: formatYMD(d), date: d });
  }

  const grouped = useMemo(() => {
    const map = new Map<string, Expense[]>();
    for (const day of days) {
      const [y, m] = day.ymd.split("-");
      const cellYm = `${y}-${m}`;
      const dayNum = parseInt(day.ymd.split("-")[2], 10);
      const items = expenses.filter((e) => {
        if (!shouldOccurInMonth(e, cellYm)) return false;
        const chargeDay = actualChargeDay(e, cellYm, paydays);
        return chargeDay === dayNum;
      });
      map.set(day.ymd, items);
    }
    return map;
  }, [days, expenses, paydays]);

  const totalAmount = Array.from(grouped.values())
    .flat()
    .reduce((s, e) => s + e.amount, 0);
  const totalCount = Array.from(grouped.values()).reduce((s, arr) => s + arr.length, 0);

  if (totalCount === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center text-muted-foreground">
        未来 30 天内暂无支出
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-muted-foreground">
        未来 30 天合计：
        <span className="font-semibold text-foreground">{formatAmount(totalAmount)}</span>
        <span className="ml-2">（{totalCount} 笔）</span>
      </div>
      {days.map((d) => {
        const items = grouped.get(d.ymd) ?? [];
        if (items.length === 0) return null;
        const dayTotal = items.reduce((s, e) => s + e.amount, 0);
        const isPay = isPayday(d.ymd, paydays);
        return (
          <div
            key={d.ymd}
            className={cn(
              "rounded-lg border bg-card overflow-hidden",
              isPay ? "border-emerald-400 dark:border-emerald-700" : "border-border",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between px-4 py-2 border-b",
                isPay
                  ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
                  : "bg-muted/30 border-border",
              )}
            >
              <div className="font-medium inline-flex items-center gap-1.5">
                {d.ymd} <span className="text-muted-foreground text-sm">周{weekdayZh(d.date)}</span>
                {isPay && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                    <Coins className="h-3 w-3" /> 发薪日
                  </span>
                )}
              </div>
              <div className="text-sm">
                <span className="font-semibold">{formatAmount(dayTotal)}</span>
                <span className="text-muted-foreground ml-2">· {items.length} 笔</span>
              </div>
            </div>
            <div className="divide-y divide-border">
              {items.map((e) => {
                const c = colorOf(e.category);
                return (
                  <div key={e.id} className="flex items-center gap-3 px-4 py-2">
                    <span className={cn("h-2 w-2 rounded-full flex-shrink-0", c.dot)} />
                    <span className="flex-1 truncate">
                      {e.name}
                      <span className="text-xs text-muted-foreground ml-2">
                        {CYCLE_LABELS[e.cycle]}
                        {e.linkedToPayday && (
                          <span className="ml-1 text-emerald-600 dark:text-emerald-400">
                            · 跟发薪日
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatAmount(e.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
