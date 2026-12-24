"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { CYCLE_LABELS, colorOf, formatAmount } from "../model";
import type { Expense } from "../model";

export function DayDetailDialog({
  detail,
  onClose,
}: {
  detail: { ymd: string; items: Expense[] } | null;
  onClose: () => void;
}) {
  const open = !!detail;
  const total = detail?.items.reduce((s, e) => s + e.amount, 0) ?? 0;
  return (
    <Dialog open={open} onOpenChange={(b) => !b && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{detail?.ymd}</DialogTitle>
          <DialogDescription>
            共 {detail?.items.length ?? 0} 笔 · {formatAmount(total)}
          </DialogDescription>
        </DialogHeader>
        {detail && (
          <div className="space-y-1 max-h-[60vh] overflow-y-auto">
            {detail.items.map((e) => {
              const c = colorOf(e.category);
              return (
                <div
                  key={e.id}
                  className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/30"
                >
                  <span className={cn("h-2.5 w-2.5 rounded-full flex-shrink-0", c.dot)} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{e.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {e.category} · {CYCLE_LABELS[e.cycle]} · {e.startMonth} 起 ·{" "}
                      {e.durationMonths} 个月
                    </div>
                  </div>
                  <div className="font-semibold tabular-nums">{formatAmount(e.amount)}</div>
                </div>
              );
            })}
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            关闭
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
