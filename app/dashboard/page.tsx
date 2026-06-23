import Image from "next/image";
import Link from "next/link";
import { Eye, FilePlus2, Heart, PenSquare, Settings2 } from "lucide-react";

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { StatsCard } from "@/components/stats-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  dashboardStats,
  monthlyViews,
  recentDashboardBlogs,
} from "@/lib/placeholder-data";

const quickActions = [
  { label: "Write a new story", icon: PenSquare, href: "/createBlog" },
  { label: "View all blogs", icon: FilePlus2, href: "/blog" },
  { label: "Edit profile", icon: Settings2, href: "/profile" },
];

export default function DashboardPage() {
  const maxViews = Math.max(...monthlyViews.map((m) => m.views));

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border/60 px-6 py-4">
          <div>
            <h1 className="font-heading text-xl font-semibold tracking-tight">
              Welcome back, Maya
            </h1>
            <p className="text-sm text-muted-foreground">
              Here&apos;s how your stories are performing.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/createBlog" className="hidden sm:block">
              <Button className="gap-1.5">
                <PenSquare className="size-4" /> New story
              </Button>
            </Link>
            <UserMenu />
          </div>
        </header>

        <main className="flex-1 space-y-6 p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dashboardStats.map((stat) => (
              <StatsCard key={stat.label} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Chart placeholder */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Views this year</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-56 items-end gap-4">
                  {monthlyViews.map((m) => (
                    <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <div
                        className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                        style={{ height: `${(m.views / maxViews) * 100}%` }}
                      />
                      <span className="text-xs text-muted-foreground">{m.month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {quickActions.map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <action.icon className="size-4 text-primary" />
                    {action.label}
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent blogs */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Recent blogs</CardTitle>
              <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>
                      <Eye className="size-3.5" />
                    </TableHead>
                    <TableHead>
                      <Heart className="size-3.5" />
                    </TableHead>
                    <TableHead>Published</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentDashboardBlogs.map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative size-9 shrink-0 overflow-hidden rounded-md">
                            <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
                          </div>
                          <span className="max-w-[220px] truncate font-medium text-foreground">
                            {blog.title}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={blog.status === "Published" ? "default" : "secondary"}>
                          {blog.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{blog.category}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {blog.views.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{blog.likes}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
