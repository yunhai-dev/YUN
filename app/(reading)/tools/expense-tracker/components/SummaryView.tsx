"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  addMonths,
  colorOf,
  formatAmount,
  getCategoriesByFrequency,
  willChargeInMonth,
} from "../model";
import type { Expense } from "../model";

export function SummaryView({
  baseYm,
  expenses,
  paydays,
}: {
  baseYm: string;
  expenses: Expense[];
  paydays: number[];
}) {
  const months: string[] = [];
  for (let i = 0; i < 12; i++) months.push(addMonths(baseYm, i));
  const baseMonthIdx = months.indexOf(baseYm);

  // 收集所有出现过的分类（保持稳定顺序：先按出现次数倒序，再按首次出现的索引）
  const categoryList = useMemo(() => getCategoriesByFrequency(expenses), [expenses]);

  // category -> month -> amount
  const matrix = useMemo(() => {
    const m: Record<string, Record<string, number>> = {};
    for (const c of categoryList) {
      m[c] = {};
      for (const mo of months) m[c][mo] = 0;
    }
    for (const e of expenses) {
      for (const mo of months) {
        if (willChargeInMonth(e, mo, paydays)) {
          m[e.category][mo] += e.amount;
        }
      }
    }
    return m;
  }, [expenses, months, categoryList, paydays]);

  const monthTotals = useMemo(() => {
    const t: Record<string, number> = {};
    for (const mo of months) {
      t[mo] = categoryList.reduce((s, c) => s + (matrix[c][mo] || 0), 0);
    }
    return t;
  }, [matrix, months, categoryList]);

  const yearTotal = months.reduce((s, mo) => s + (monthTotals[mo] || 0), 0);

  return (
    <div className="rounded-lg border border-border overflow-x-auto">
      <table className="w-full text-sm min-w-[800px]">
        <thead className="bg-muted/40">
          <tr>
            <th className="px-3 py-2 text-left font-medium sticky left-0 bg-muted/40 z-10">分类</th>
            {months.map((mo, i) => (
              <th
                key={mo}
                className={cn(
                  "px-3 py-2 text-right font-medium",
                  i === baseMonthIdx && "bg-blue-50 dark:bg-blue-950/30",
                )}
              >
                {parseInt(mo.split("-")[1], 10)}月
              </th>
            ))}
            <th className="px-3 py-2 text-right font-medium">合计</th>
          </tr>
        </thead>
        <tbody>
          {categoryList.map((c) => {
            const c2 = colorOf(c);
            const rowTotal = months.reduce((s, mo) => s + (matrix[c][mo] || 0), 0);
            return (
              <tr key={c} className="border-t border-border">
                <td className="px-3 py-2 sticky left-0 bg-card z-10">
                  <span className="inline-flex items-center gap-2">
                    <span className={cn("h-2 w-2 rounded-full", c2.dot)} />
                    {c}
                  </span>
                </td>
                {months.map((mo, i) => {
                  const v = matrix[c][mo];
                  return (
                    <td
                      key={mo}
                      className={cn(
                        "px-3 py-2 text-right tabular-nums",
                        i === baseMonthIdx && "bg-blue-50/50 dark:bg-blue-950/20",
                      )}
                    >
                      {v === 0 ? (
                        <span className="text-muted-foreground">-</span>
                      ) : (
                        Math.round(v).toLocaleString("zh-CN")
                      )}
                    </td>
                  );
                })}
                <td className="px-3 py-2 text-right tabular-nums font-semibold">
                  {Math.round(rowTotal).toLocaleString("zh-CN")}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-border bg-muted/20">
            <td className="px-3 py-2 font-semibold sticky left-0 bg-muted/20 z-10">合计</td>
            {months.map((mo, i) => (
              <td
                key={mo}
                className={cn(
                  "px-3 py-2 text-right tabular-nums font-semibold",
                  i === baseMonthIdx && "bg-blue-100/50 dark:bg-blue-950/30",
                )}
              >
                {Math.round(monthTotals[mo] || 0).toLocaleString("zh-CN")}
              </td>
            ))}
            <td className="px-3 py-2 text-right tabular-nums font-bold">
              {Math.round(yearTotal).toLocaleString("zh-CN")}
            </td>
          </tr>
        </tfoot>
      </table>
      <div className="px-3 py-2 text-xs text-muted-foreground border-t border-border">
        12 个月累计：{formatAmount(yearTotal)}
      </div>
    </div>
  );
}
