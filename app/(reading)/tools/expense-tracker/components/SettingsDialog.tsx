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
import { useToast } from "@/hooks/use-toast";
import type { Settings } from "../model";

export function SettingsDialog({
  open,
  onOpenChange,
  settings,
  onChange,
}: {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  settings: Settings;
  onChange: (s: Settings) => void;
}) {
  const { toast } = useToast();
  const [draft, setDraft] = useState<number[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraft([...settings.paydays]);
      setInput("");
      setError(null);
    }
  }, [open, settings.paydays]);

  function addDay() {
    const n = parseInt(input, 10);
    if (!isFinite(n) || n < 1 || n > 31) {
      setError("请输入 1-31 之间的整数");
      return;
    }
    if (draft.includes(n)) {
      setError(`${n} 号已在列表中`);
      return;
    }
    setDraft([...draft, n].sort((a, b) => a - b));
    setInput("");
    setError(null);
  }

  function removeDay(d: number) {
    setDraft(draft.filter((x) => x !== d));
  }

  function handleSave() {
    onChange({ paydays: draft });
    toast({ title: "发薪日已保存" });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>发薪日设置</DialogTitle>
          <DialogDescription>
            配置你每月的发薪日（日历会用特殊颜色高亮发薪日）。关联发薪日的支出，实际扣款日会随发薪日变化。
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-1.5 min-h-[40px] p-2 rounded-md border border-border bg-muted/20">
            {draft.length === 0 ? (
              <span className="text-sm text-muted-foreground">尚未设置发薪日</span>
            ) : (
              draft.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-sm"
                >
                  {d} 号
                  <button
                    type="button"
                    onClick={() => removeDay(d)}
                    className="hover:text-emerald-900 dark:hover:text-emerald-100"
                    aria-label={`移除 ${d} 号`}
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>
          <div className="flex gap-2">
            <Input
              type="number"
              min={1}
              max={31}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addDay();
                }
              }}
              placeholder="输入 1-31 的发薪日"
            />
            <Button type="button" variant="outline" onClick={addDay}>
              添加
            </Button>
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
