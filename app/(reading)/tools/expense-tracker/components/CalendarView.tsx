"use client";

import { useMemo } from "react";
import { Coins } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  actualChargeDay,
  colorOf,
  daysInMonth,
  formatAmount,
  formatYMD,
  isPayday,
  shouldOccurInMonth,
  todayYmd,
  ymToDate,
} from "../model";
import type { Expense } from "../model";

export function CalendarView({
  ym,
  expenses,
  paydays,
  onCellClick,
}: {
  ym: string;
  expenses: Expense[];
  paydays: number[];
  onCellClick: (ymd: string, items: Expense[]) => void;
}) {
  const firstDate = ymToDate(ym);
  const totalDays = daysInMonth(ym);
  const firstWeekday = firstDate.getDay(); // 0=日

  const cells: { ymd: string; inMonth: boolean }[] = [];
  // 上月填充
  for (let i = firstWeekday - 1; i >= 0; i--) {
    const d = new Date(firstDate);
    d.setDate(d.getDate() - (i + 1));
    cells.push({ ymd: formatYMD(d), inMonth: false });
  }
  // 当月
  for (let day = 1; day <= totalDays; day++) {
    const d = new Date(parseInt(ym.split("-")[0]), parseInt(ym.split("-")[1]) - 1, day);
    cells.push({ ymd: formatYMD(d), inMonth: true });
  }
  // 下月填充到 6 行 = 42 格
  while (cells.length < 42) {
    const last = cells[cells.length - 1];
    const [ly, lm, ld] = last.ymd.split("-").map(Number);
    const d = new Date(ly, lm - 1, ld + 1);
    cells.push({ ymd: formatYMD(d), inMonth: false });
  }

  // 把 expenses 按发生日（年月日）聚合
  const itemsByYmd = useMemo(() => {
    const map = new Map<string, Expense[]>();
    for (const cell of cells) {
      const [y, m] = cell.ymd.split("-");
      const cellYm = `${y}-${m}`;
      const day = parseInt(cell.ymd.split("-")[2], 10);
      const items = expenses.filter((e) => {
        if (!shouldOccurInMonth(e, cellYm)) return false;
        const chargeDay = actualChargeDay(e, cellYm, paydays);
        return chargeDay === day;
      });
      map.set(cell.ymd, items);
    }
    return map;
  }, [cells, expenses, paydays]);

  const today = todayYmd();

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="grid grid-cols-7 bg-muted/40 text-xs text-muted-foreground">
        {["日", "一", "二", "三", "四", "五", "六"].map((w) => (
          <div key={w} className="px-2 py-2 text-center font-medium">
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((cell, idx) => {
          const items = itemsByYmd.get(cell.ymd) ?? [];
          const dayNum = parseInt(cell.ymd.split("-")[2], 10);
          const dayTotal = items.reduce((s, e) => s + e.amount, 0);
          const isToday = cell.ymd === today;
          const isPay = cell.inMonth && isPayday(cell.ymd, paydays);
          const visible = items.slice(0, 6);
          const overflow = items.length - visible.length;
          const overflowTotal = items.slice(6).reduce((s, e) => s + e.amount, 0);
          return (
            <div
              key={idx}
              className={cn(
                "min-h-[110px] border-t border-l border-border p-1.5 flex flex-col gap-1 cursor-pointer hover:bg-accent/30 transition-colors",
                idx % 7 === 6 && "border-r",
                !cell.inMonth && "bg-muted/20 text-muted-foreground",
                isPay &&
                  "bg-emerald-100 dark:bg-emerald-500/25 ring-2 ring-emerald-500 dark:ring-emerald-400",
                idx >= 35 && "border-b",
              )}
              onClick={() => items.length > 0 && onCellClick(cell.ymd, items)}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "text-sm font-medium inline-flex items-center gap-1",
                    isToday &&
                      "inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white",
                    isPay && !isToday && "text-emerald-800 dark:text-emerald-300 font-bold",
                  )}
                >
                  {dayNum}
                  {isPay && (
                    <Coins
                      className="h-3 w-3 text-emerald-700 dark:text-emerald-200"
                      aria-label="发薪日"
                    />
                  )}
                </span>
                {items.length > 0 && (
                  <span
                    className={cn(
                      "text-xs font-semibold text-muted-foreground",
                      isPay && "text-emerald-800 dark:text-emerald-300",
                    )}
                  >
                    {formatAmount(dayTotal)}
                  </span>
                )}
              </div>
              <div className="flex-1 flex flex-col gap-0.5 text-xs overflow-hidden">
                {visible.map((e) => {
                  const c = colorOf(e.category);
                  return (
                    <div
                      key={e.id}
                      className={cn("flex items-center gap-1 px-1 rounded truncate", c.bg, c.text)}
                      title={`${e.name} · ${formatAmount(e.amount)}`}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", c.dot)} />
                      <span className="truncate">{e.name}</span>
                      <span className="ml-auto tabular-nums hidden sm:inline">
                        {Math.round(e.amount).toLocaleString("zh-CN")}
                      </span>
                    </div>
                  );
                })}
                {overflow > 0 && (
                  <button
                    onClick={(ev) => {
                      ev.stopPropagation();
                      onCellClick(cell.ymd, items);
                    }}
                    className="text-blue-600 dark:text-blue-400 text-xs px-1 text-left hover:underline"
                  >
                    +{overflow} 更多 · {formatAmount(overflowTotal)}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
