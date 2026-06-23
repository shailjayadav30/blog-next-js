import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  PenSquare,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { BlogCard } from "@/components/blog-card";
import { FeaturedBlogCard } from "@/components/featured-blog-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  blogs,
  categories,
  featuredBlogs,
  trendingBlogs,
} from "@/lib/placeholder-data";

const categoryIcons = [BookOpen, Sparkles, Compass, TrendingUp];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              <Feather className="size-3" /> Now in public beta
            </Badge>
            <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Stories worth slowing down for.
            </h1>
            <p className="max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
              Inkwell is a quiet, premium home for writers and curious
              readers — thoughtful essays, deep dives, and ideas that don&apos;t
              need to shout to be heard.
            </p>

            <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <Input placeholder="Enter your email" className="h-11" />
              <Button size="lg" className="h-11 shrink-0 gap-1.5">
                Get started <ArrowRight className="size-4" />
              </Button>
            </div>

            <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
              <span>Join 24,000+ readers</span>
              <span aria-hidden>·</span>
              <Link
                href="/createBlog"
                className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
              >
                <PenSquare className="size-3.5" /> Start writing
              </Link>
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                Featured stories
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Hand-picked by our editors this week.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              View all <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredBlogs.map((blog) => (
              <FeaturedBlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>

        {/* Trending */}
        <section className="border-t border-border/60 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <h2 className="font-heading flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <TrendingUp className="size-6 text-primary" /> Trending now
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  What readers can&apos;t stop sharing.
                </p>
              </div>
              <Link
                href="/blog"
                className="hidden items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
              >
                View all <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trendingBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Explore by category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Find your next favorite read.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((category, i) => {
              const Icon = categoryIcons[i % categoryIcons.length];
              const count = blogs.filter((b) => b.category === category).length;
              return (
                <Link
                  key={category}
                  href="/blog"
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{category}</h3>
                    <p className="text-xs text-muted-foreground">{count} stories</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Newsletter */}
        <section className="border-t border-border/60">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <Badge variant="secondary" className="mb-4">
              Weekly digest
            </Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Never miss a good story.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Get the best of Inkwell delivered to your inbox every Friday —
              no noise, just the stories worth your time.
            </p>
            <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <Input placeholder="you@example.com" className="h-11" />
              <Button size="lg" className="h-11 shrink-0">
                Subscribe
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Free forever. Unsubscribe anytime.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
