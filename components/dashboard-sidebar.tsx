import Link from "next/link";
import {
  Feather,
  FileText,
  LayoutDashboard,
  PenSquare,
  Settings,
  User,
} from "lucide-react";

import { currentUser } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, active: true },
  { label: "My Blogs", href: "/dashboard", icon: FileText },
  { label: "Write", href: "/createBlog", icon: PenSquare },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/dashboard", icon: Settings },
];

export function DashboardSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border/60 bg-muted/20 px-4 py-6 lg:flex">
      <Link href="/" className="flex items-center gap-2 px-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Feather className="size-4" />
        </span>
        <span className="font-heading text-lg font-semibold tracking-tight">Inkwell</span>
      </Link>

      <nav className="mt-8 flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              item.active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/createBlog"
        className={cn(buttonVariants({ variant: "default" }), "mt-6 w-full gap-1.5")}
      >
        <PenSquare className="size-4" /> New story
      </Link>

      <div className="mt-auto flex items-center gap-3 rounded-lg border border-border/60 bg-background p-3">
        <Avatar className="size-9">
          <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
        <div className="leading-tight">
          <p className="text-sm font-medium text-foreground">{currentUser.name}</p>
          <p className="text-xs text-muted-foreground">{currentUser.role}</p>
        </div>
      </div>
    </aside>
  );
}
