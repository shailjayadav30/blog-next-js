"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

interface CategoryPillsProps {
  categories: string[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function CategoryPills({
  categories,
  defaultValue = "All",
  onChange,
  className,
}: CategoryPillsProps) {
  const [active, setActive] = useState(defaultValue);
  const items = ["All", ...categories];

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => {
            setActive(item);
            onChange?.(item);
          }}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
            active === item
              ? "border-transparent bg-primary text-primary-foreground"
              : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground",
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
