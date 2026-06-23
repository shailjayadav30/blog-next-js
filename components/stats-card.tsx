import type { LucideIcon } from "lucide-react";
import { TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "flat";
  icon?: LucideIcon;
}

export function StatsCard({ label, value, change, trend, icon: Icon = TrendingUp }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
        </div>
        <span className="font-heading text-2xl font-semibold tracking-tight">{value}</span>
        <span
          className={cn(
            "text-xs font-medium",
            trend === "up" && "text-emerald-600 dark:text-emerald-400",
            trend === "down" && "text-destructive",
            trend === "flat" && "text-muted-foreground",
          )}
        >
          {change}
        </span>
      </CardContent>
    </Card>
  );
}
