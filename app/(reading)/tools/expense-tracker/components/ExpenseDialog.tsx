"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CYCLE_LABELS, todayYm } from "../model";
import type { Cycle, Expense } from "../model";

export function ExpenseDialog({
  open,
  onOpenChange,
  editing,
  onSave,
  existingCategories,
  paydays,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  editing: Expense | null;
  onSave: (e: Omit<Expense, "id"> & { id?: string }) => void;
  existingCategories: string[];
  paydays: number[];
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>("");
  const [customCategory, setCustomCategory] = useState("");
  const [dayOfMonth, setDayOfMonth] = useState("1");
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [startMonth, setStartMonth] = useState("");
  const [durationMonths, setDurationMonths] = useState("12");
  const [note, setNote] = useState("");
  const [linkedToPayday, setLinkedToPayday] = useState(false);
  const [paydayOffset, setPaydayOffset] = useState("0");

  useEffect(() => {
    setStartMonth((prev) => prev || todayYm());
  }, []);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      if (editing) {
        setName(editing.name);
        setAmount(String(editing.amount));
        const isExisting = existingCategories.includes(editing.category);
        setCategory(isExisting ? editing.category : "__custom__");
        setCustomCategory(isExisting ? "" : editing.category);
        setDayOfMonth(String(editing.dayOfMonth));
        setCycle(editing.cycle);
        setStartMonth(editing.startMonth);
        setDurationMonths(String(editing.durationMonths));
        setNote(editing.note);
        setLinkedToPayday(!!editing.linkedToPayday);
        setPaydayOffset(String(editing.paydayOffset ?? 0));
      } else {
        setName("");
        setAmount("");
        setCategory(existingCategories[0] ?? "__custom__");
        setCustomCategory("");
        setDayOfMonth("1");
        setCycle("monthly");
        setStartMonth(todayYm());
        setDurationMonths("12");
        setNote("");
        setLinkedToPayday(false);
        setPaydayOffset("0");
      }
      setError(null);
    }
  }, [open, editing, existingCategories]);

  function handleSave() {
    const finalCategory = category === "__custom__" ? customCategory.trim() : category;
    if (!name.trim()) return setError("请输入名称");
    const amountNum = parseFloat(amount);
    if (!isFinite(amountNum) || amountNum <= 0) return setError("请输入大于 0 的金额");
    if (!finalCategory) return setError("请选择或输入分类");
    const dayNum = parseInt(dayOfMonth, 10);
    if (!isFinite(dayNum) || dayNum < 1 || dayNum > 31) return setError("扣款日必须在 1-31 之间");
    if (!/^\d{4}-\d{2}$/.test(startMonth)) return setError("起始月格式错误（YYYY-MM）");
    const durNum = parseInt(durationMonths, 10);
    if (!isFinite(durNum) || durNum < 1) return setError("持续月数必须 ≥ 1");

    const offsetNum = parseInt(paydayOffset, 10);
    const usePayday = linkedToPayday && paydays.length > 0;
    if (linkedToPayday && paydays.length === 0) {
      return setError('请先在"发薪日设置"中配置发薪日');
    }
    if (usePayday && !isFinite(offsetNum)) {
      return setError("发薪日偏移必须是整数");
    }

    onSave({
      name: name.trim(),
      amount: amountNum,
      category: finalCategory,
      dayOfMonth: dayNum,
      cycle,
      startMonth,
      durationMonths: durNum,
      note: note.trim(),
      linkedToPayday: usePayday ? true : undefined,
      paydayOffset: usePayday ? offsetNum : undefined,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? "编辑支出" : "添加支出"}</DialogTitle>
          <DialogDescription>
            配置周期（每月/每季/每半年/每年）+ 起始月 + 持续月数。
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="name">名称</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="如：房租"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="amount">金额（元）</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="3500"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="day">扣款日</Label>
              <Input
                id="day"
                type="number"
                min={1}
                max={31}
                value={dayOfMonth}
                onChange={(e) => setDayOfMonth(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="category">分类</Label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
            >
              {existingCategories.length === 0 && <option value="__custom__">+ 新建分类...</option>}
              {existingCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              {existingCategories.length > 0 && <option value="__custom__">+ 新建分类...</option>}
            </select>
            {category === "__custom__" && (
              <Input
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="输入新分类名称"
                className="mt-1.5"
              />
            )}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cycle">周期</Label>
            <select
              id="cycle"
              value={cycle}
              onChange={(e) => setCycle(e.target.value as Cycle)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
            >
              {(Object.keys(CYCLE_LABELS) as Cycle[]).map((k) => (
                <option key={k} value={k}>
                  {CYCLE_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="startMonth">起始月</Label>
              <Input
                id="startMonth"
                type="month"
                value={startMonth}
                onChange={(e) => setStartMonth(e.target.value)}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="duration">持续月数</Label>
              <Input
                id="duration"
                type="number"
                min={1}
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="note">备注</Label>
            <Input
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="可选"
            />
          </div>

          {/* 发薪日关联 */}
          <div className="rounded-md border border-dashed border-border p-3 grid gap-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={linkedToPayday}
                onChange={(e) => setLinkedToPayday(e.target.checked)}
                disabled={paydays.length === 0}
                className="h-4 w-4 rounded border-input"
              />
              <span>实际扣款日跟发薪日走</span>
              {paydays.length === 0 && (
                <span className="text-xs text-muted-foreground">（需先在顶部"发薪日"中设置）</span>
              )}
              {paydays.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  （发薪日：{paydays.join("、")} 号）
                </span>
              )}
            </label>
            {linkedToPayday && paydays.length > 0 && (
              <div className="grid grid-cols-[auto_1fr] gap-2 items-center pl-6">
                <Label htmlFor="paydayOffset" className="text-xs whitespace-nowrap">
                  偏移天数
                </Label>
                <Input
                  id="paydayOffset"
                  type="number"
                  step="1"
                  value={paydayOffset}
                  onChange={(e) => setPaydayOffset(e.target.value)}
                  placeholder="0 = 发薪日当天；负数 = 发薪后扣款"
                />
              </div>
            )}
          </div>

          {error && (
            <div className="text-sm text-red-500 bg-red-50 dark:bg-red-950/30 px-3 py-2 rounded-md border border-red-200 dark:border-red-900">
              {error}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>保存</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
