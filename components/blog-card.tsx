import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

import type { Blog } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export function BlogCard({ blog, className }: { blog: Blog; className?: string }) {
  return (
    <Card className={cn("group p-0 transition-shadow hover:shadow-lg", className)}>
      <Link href={`/blog/${blog.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <Badge className="absolute left-3 top-3 backdrop-blur" variant="secondary">
            {blog.category}
          </Badge>
        </div>

        <CardContent className="flex flex-1 flex-col gap-3 pt-4">
          <h3 className="font-heading text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{blog.excerpt}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
                <AvatarFallback>{blog.author.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <span className="text-xs font-medium text-foreground">{blog.author.name}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>
                {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <span aria-hidden>·</span>
              <span className="flex items-center gap-1">
                <Clock className="size-3" />
                {blog.readingTime} min
              </span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
