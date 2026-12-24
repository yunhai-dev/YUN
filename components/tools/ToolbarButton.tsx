"use client";

import type { ComponentType } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ToolbarButtonProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  action: () => void;
  active?: boolean;
  label?: string;
  /** Square icon-only button; the default is a padded button that can show a label. */
  compact?: boolean;
}

/** Icon action button with a tooltip, shared by the JSON and Markdown editor toolbars. */
export function ToolbarButton({
  icon: Icon,
  title,
  action,
  active = false,
  label,
  compact = false,
}: ToolbarButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          onClick={action}
          className={
            compact
              ? `h-8 w-8 p-0 hover:bg-muted ${active ? "bg-muted text-primary" : "text-muted-foreground"}`
              : `h-8 px-2 gap-1.5 hover:bg-muted ${active ? "bg-muted text-primary" : "text-muted-foreground"}`
          }
        >
          <Icon className="h-4 w-4" />
          {label && <span className="text-xs">{label}</span>}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{title}</p>
      </TooltipContent>
    </Tooltip>
  );
}
