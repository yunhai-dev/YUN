"use client";

import { useMemo } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CYCLE_LABELS, colorOf, compareYm, endMonthOf, formatAmount } from "../model";
import type { Expense } from "../model";

export function AllExpensesView({
  expenses,
  onEdit,
  onDelete,
}: {
  expenses: Expense[];
  onEdit: (e: Expense) => void;
  onDelete: (id: string) => void;
}) {
  const sorted = useMemo(() => {
    return [...expenses].sort((a, b) => {
      const c1 = compareYm(a.startMonth, b.startMonth);
      if (c1 !== 0) return c1;
      return a.dayOfMonth - b.dayOfMonth;
    });
  }, [expenses]);

  if (sorted.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center text-muted-foreground">
        暂无支出，点击右上添加支出按钮开始记录
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border overflow-x-auto">
      <table className="w-full text-sm min-w-[700px]">
        <thead className="bg-muted/40">
          <tr>
            <th className="px-3 py-2 text-left font-medium">名称</th>
            <th className="px-3 py-2 text-left font-medium">分类</th>
            <th className="px-3 py-2 text-right font-medium">金额</th>
            <th className="px-3 py-2 text-center font-medium">扣款日</th>
            <th className="px-3 py-2 text-left font-medium">周期</th>
            <th className="px-3 py-2 text-left font-medium">起始月</th>
            <th className="px-3 py-2 text-right font-medium">持续</th>
            <th className="px-3 py-2 text-left font-medium">结束月</th>
            <th className="px-3 py-2 text-right font-medium">操作</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((e) => {
            const c = colorOf(e.category);
            return (
              <tr key={e.id} className="border-t border-border hover:bg-muted/20">
                <td className="px-3 py-2 font-medium">{e.name}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={cn("h-2 w-2 rounded-full", c.dot)} />
                    {e.category}
                  </span>
                </td>
                <td className="px-3 py-2 text-right tabular-nums font-semibold">
                  {formatAmount(e.amount)}
                </td>
                <td className="px-3 py-2 text-center">
                  {e.dayOfMonth} 号
                  {e.linkedToPayday && (
                    <span
                      className="ml-1 inline-flex items-center px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs"
                      title={`跟随发薪日，偏移 ${e.paydayOffset ?? 0} 天`}
                    >
                      跟薪
                    </span>
                  )}
                </td>
                <td className="px-3 py-2">{CYCLE_LABELS[e.cycle]}</td>
                <td className="px-3 py-2">{e.startMonth}</td>
                <td className="px-3 py-2 text-right tabular-nums">{e.durationMonths}</td>
                <td className="px-3 py-2">{endMonthOf(e)}</td>
                <td className="px-3 py-2">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(e)} title="编辑">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(e.id)}
                      title="删除"
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
