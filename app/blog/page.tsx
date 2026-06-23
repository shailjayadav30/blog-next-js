import { ChevronLeft, ChevronRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { BlogCard } from "@/components/blog-card";
import { CategoryPills } from "@/components/category-pills";
import { SearchBar } from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { blogs, categories } from "@/lib/placeholder-data";

export default function BlogListingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-border/60 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              All stories
            </h1>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Browse {blogs.length} stories from writers across design,
              technology, culture, and more.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar className="sm:max-w-md" />
            <Select defaultValue="latest">
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="popular">Most popular</SelectItem>
                <SelectItem value="trending">Trending</SelectItem>
                <SelectItem value="reading-time">Reading time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mt-6">
            <CategoryPills categories={categories} />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-2">
            <Button variant="outline" size="icon" aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Button>
            {[1, 2, 3].map((page) => (
              <Button
                key={page}
                variant={page === 1 ? "default" : "outline"}
                size="icon"
              >
                {page}
              </Button>
            ))}
            <Button variant="outline" size="icon" aria-label="Next page">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
