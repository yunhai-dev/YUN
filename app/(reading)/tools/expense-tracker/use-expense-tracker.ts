"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  genId,
  getCategoriesByFrequency,
  isValidExpense,
  loadExpenses,
  loadSettings,
  loadView,
  saveExpenses,
  saveSettings,
  saveView,
  todayYm,
} from "./model";
import type { Expense, Settings, ViewTab } from "./model";

/** State, persistence and CRUD actions for the fixed-expense tracker page. */
export function useExpenseTracker() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [view, setView] = useState<ViewTab>("calendar");
  const [currentYm, setCurrentYm] = useState<string>("");
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dayDetail, setDayDetail] = useState<{ ymd: string; items: Expense[] } | null>(null);
  const [settings, setSettings] = useState<Settings>({ paydays: [] });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setExpenses(loadExpenses());
    setView(loadView());
    setSettings(loadSettings());
    setCurrentYm(todayYm());
    setHydrated(true);
  }, []);

  // 从已有数据中按出现次数倒序动态提取分类
  const existingCategories = useMemo(() => getCategoriesByFrequency(expenses), [expenses]);

  useEffect(() => {
    if (hydrated) saveExpenses(expenses);
  }, [expenses, hydrated]);

  useEffect(() => {
    saveView(view);
  }, [view]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  function openAdd() {
    setEditingExpense(null);
    setDialogOpen(true);
  }

  function openEdit(exp: Expense) {
    setEditingExpense(exp);
    setDialogOpen(true);
  }

  function deleteExpense(id: string) {
    const target = expenses.find((e) => e.id === id);
    if (!target) return;
    if (!window.confirm(`确定删除「${target.name}」吗？`)) return;
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast({ title: "已删除" });
  }

  function saveExpense(input: Omit<Expense, "id"> & { id?: string }) {
    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((e) => (e.id === editingExpense.id ? { ...input, id: editingExpense.id } : e)),
      );
      toast({ title: "已保存" });
    } else {
      const exp: Expense = { ...input, id: genId() };
      setExpenses((prev) => [...prev, exp]);
      toast({ title: "已添加" });
    }
    setDialogOpen(false);
  }

  function exportJson() {
    if (expenses.length === 0) {
      toast({ title: "暂无数据可导出" });
      return;
    }
    const blob = new Blob([JSON.stringify(expenses, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date();
    const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    a.href = url;
    a.download = `expenses-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "已导出" });
  }

  function importJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        if (!Array.isArray(parsed)) throw new Error("JSON 格式错误：应为数组");
        const valid = parsed.filter(isValidExpense);
        if (valid.length === 0) throw new Error("没有合法的支出项");
        if (
          expenses.length > 0 &&
          !window.confirm(
            `即将导入 ${valid.length} 笔支出，覆盖当前 ${expenses.length} 笔。确定继续？`,
          )
        ) {
          return;
        }
        setExpenses(valid);
        toast({ title: `已导入 ${valid.length} 笔` });
      } catch (err) {
        toast({ title: "导入失败", description: (err as Error).message });
      }
    };
    reader.readAsText(file);
    // 重置 input，允许同名文件再次导入
    e.target.value = "";
  }

  return {
    fileInputRef,
    expenses,
    view,
    setView,
    currentYm,
    setCurrentYm,
    editingExpense,
    dialogOpen,
    setDialogOpen,
    dayDetail,
    setDayDetail,
    settings,
    setSettings,
    settingsOpen,
    setSettingsOpen,
    hydrated,
    existingCategories,
    openAdd,
    openEdit,
    deleteExpense,
    saveExpense,
    exportJson,
    importJson,
  };
}
