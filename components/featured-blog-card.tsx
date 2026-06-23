import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

import type { Blog } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function FeaturedBlogCard({ blog, className }: { blog: Blog; className?: string }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={cn(
        "group relative flex min-h-[420px] flex-col overflow-hidden rounded-2xl ring-1 ring-foreground/10",
        className,
      )}
    >
      <Image
        src={blog.coverImage}
        alt={blog.title}
        fill
        priority
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      <div className="relative mt-auto flex flex-col gap-3 p-6 sm:p-8">
        <Badge className="w-fit bg-white/15 text-white ring-1 ring-white/30 backdrop-blur">
          {blog.category}
        </Badge>
        <h2 className="font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl line-clamp-2">
          {blog.title}
        </h2>
        <p className="max-w-xl text-sm text-white/80 line-clamp-2">{blog.subtitle}</p>

        <div className="mt-2 flex items-center gap-3">
          <Avatar className="size-8 ring-2 ring-white/50">
            <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
            <AvatarFallback>{blog.author.name.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium text-white">{blog.author.name}</span>
            <span className="flex items-center gap-1.5 text-xs text-white/70">
              {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
              <span aria-hidden>·</span>
              <Clock className="size-3" /> {blog.readingTime} min read
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
