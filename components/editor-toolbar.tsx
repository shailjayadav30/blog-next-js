"use client";

import { useState } from "react";
import {
  Bold,
  Code2,
  Heading2,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Underline,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const formatTools = [
  { id: "heading", icon: Heading2, label: "Heading" },
  { id: "bold", icon: Bold, label: "Bold" },
  { id: "italic", icon: Italic, label: "Italic" },
  { id: "underline", icon: Underline, label: "Underline" },
] as const;

const listTools = [
  { id: "bullet-list", icon: List, label: "Bulleted list" },
  { id: "numbered-list", icon: ListOrdered, label: "Numbered list" },
  { id: "quote", icon: Quote, label: "Quote" },
  { id: "code", icon: Code2, label: "Code block" },
] as const;

const insertTools = [
  { id: "link", icon: Link2, label: "Link" },
  { id: "image", icon: ImageIcon, label: "Upload image" },
  { id: "video", icon: Video, label: "Embed video" },
  { id: "divider", icon: Minus, label: "Divider" },
] as const;

function ToolbarButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Bold;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-pressed={active}
            aria-label={label}
            onClick={onClick}
            className={cn(active && "bg-muted text-foreground")}
          />
        }
      >
        <Icon className="size-4" />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function EditorToolbar() {
  const [active, setActive] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

  return (
    <div className="sticky top-16 z-30 flex flex-wrap items-center gap-1 rounded-xl border border-border bg-background/95 p-1.5 shadow-sm backdrop-blur">
      {formatTools.map((tool) => (
        <ToolbarButton
          key={tool.id}
          icon={tool.icon}
          label={tool.label}
          active={active.has(tool.id)}
          onClick={() => toggle(tool.id)}
        />
      ))}
      <Separator orientation="vertical" className="mx-1 h-5" />
      {listTools.map((tool) => (
        <ToolbarButton
          key={tool.id}
          icon={tool.icon}
          label={tool.label}
          active={active.has(tool.id)}
          onClick={() => toggle(tool.id)}
        />
      ))}
      <Separator orientation="vertical" className="mx-1 h-5" />
      {insertTools.map((tool) => (
        <ToolbarButton key={tool.id} icon={tool.icon} label={tool.label} />
      ))}
    </div>
  );
}
