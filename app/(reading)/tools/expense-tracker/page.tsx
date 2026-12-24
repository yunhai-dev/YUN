"use client";

import type { ComponentType } from "react";
import {
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Coins,
  Download,
  FolderOpen,
  List,
  Plus,
  Upload,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { addMonths, formatYM, todayYm } from "./model";
import type { ViewTab } from "./model";
import { useExpenseTracker } from "./use-expense-tracker";
import { AllExpensesView } from "./components/AllExpensesView";
import { CalendarView } from "./components/CalendarView";
import { DayDetailDialog } from "./components/DayDetailDialog";
import { ExpenseDialog } from "./components/ExpenseDialog";
import { FooterStats } from "./components/FooterStats";
import { List30View } from "./components/List30View";
import { SettingsDialog } from "./components/SettingsDialog";
import { SummaryView } from "./components/SummaryView";

const TITLE = "固定支出管理";

const TABS: {
  key: ViewTab;
  label: string;
  Icon: ComponentType<{ className?: string }>;
}[] = [
  { key: "calendar", label: "日历", Icon: CalendarDays },
  { key: "list", label: "列表(30天)", Icon: List },
  { key: "summary", label: "汇总(12月)", Icon: BarChart3 },
  { key: "all", label: "全部支出", Icon: FolderOpen },
];

export default function ExpenseTrackerPage() {
  const {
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
  } = useExpenseTracker();

  if (!hydrated) {
    return (
      <main className="min-h-screen flex flex-col">
        <div className="main pt-32 pb-16">
          <h1 className="sr-only">{TITLE}</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      <div className="main pt-32 pb-16">
        {/* 顶栏 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Wallet className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-4xl font-bold">{TITLE}</h1>
              <p className="text-sm text-muted-foreground">
                记录每月固定支出，日历 / 列表 / 汇总视图，本地存储
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={openAdd}>
              <Plus className="h-4 w-4 mr-1" /> 添加支出
            </Button>
            <Button variant="outline" onClick={() => setSettingsOpen(true)}>
              <Coins className="h-4 w-4 mr-1" /> 发薪日
              {settings.paydays.length > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                  {settings.paydays.length}
                </span>
              )}
            </Button>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4 mr-1" /> 导入
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={importJson}
            />
            <Button variant="outline" onClick={exportJson}>
              <Download className="h-4 w-4 mr-1" /> 导出
            </Button>
          </div>
        </div>

        {/* Tab */}
        <div className="flex flex-wrap gap-2 mb-4 border-b border-border">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setView(t.key)}
              className={cn(
                "px-4 py-2 text-sm transition-colors border-b-2 -mb-px inline-flex items-center gap-1.5",
                view === t.key
                  ? "border-primary text-foreground font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              <t.Icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* 月份切换器（日历 / 汇总视图需要） */}
        {(view === "calendar" || view === "summary") && (
          <div className="flex items-center gap-3 mb-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentYm((v) => addMonths(v, -1))}
              disabled={!hydrated}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-lg font-semibold min-w-[120px] text-center">
              {hydrated ? formatYM(currentYm) : "----年--月"}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentYm((v) => addMonths(v, 1))}
              disabled={!hydrated}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentYm(todayYm())}
              disabled={!hydrated}
            >
              今天
            </Button>
          </div>
        )}

        {/* 主区域 */}
        <div>
          {view === "calendar" && (
            <CalendarView
              ym={currentYm}
              expenses={expenses}
              paydays={settings.paydays}
              onCellClick={(ymd, items) => setDayDetail({ ymd, items })}
            />
          )}
          {view === "list" && <List30View expenses={expenses} paydays={settings.paydays} />}
          {view === "summary" && (
            <SummaryView baseYm={currentYm} expenses={expenses} paydays={settings.paydays} />
          )}
          {view === "all" && (
            <AllExpensesView expenses={expenses} onEdit={openEdit} onDelete={deleteExpense} />
          )}
        </div>

        {/* 底部统计 */}
        <FooterStats expenses={expenses} paydays={settings.paydays} />
      </div>

      {/* 添加 / 编辑弹窗 */}
      <ExpenseDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        editing={editingExpense}
        onSave={saveExpense}
        existingCategories={existingCategories}
        paydays={settings.paydays}
      />

      {/* 日期详情弹窗 */}
      <DayDetailDialog detail={dayDetail} onClose={() => setDayDetail(null)} />

      {/* 发薪日设置弹窗 */}
      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        settings={settings}
        onChange={setSettings}
      />
    </main>
  );
}
