"use client";

import Link from "next/link";
import { ArrowLeft, ImagePlus, Tag, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditorToolbar } from "@/components/editor-toolbar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/placeholder-data";

const suggestedTags = ["Design Systems", "Product", "Engineering", "Career"];

export default function CreateBlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border/60 bg-background/95 px-4 py-3 backdrop-blur sm:px-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to dashboard
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-muted-foreground sm:inline">
            Saved a moment ago
          </span>
          <Button variant="outline">Save draft</Button>
          <Button variant="outline">Preview</Button>
          <Button>Publish</Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {/* Cover image */}
        <button
          type="button"
          className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/30 py-14 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <ImagePlus className="size-6" />
          <span className="text-sm font-medium">Add a cover image</span>
          <span className="text-xs">Recommended size 1600×900</span>
        </button>

        {/* Category + tags */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Select defaultValue={categories[0]}>
            <SelectTrigger className="w-full sm:w-56">
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex flex-1 flex-wrap items-center gap-2">
            {suggestedTags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1 py-1 pr-1.5">
                {tag}
                <button type="button" aria-label={`Remove ${tag}`}>
                  <X className="size-3" />
                </button>
              </Badge>
            ))}
            <button
              type="button"
              className="flex items-center gap-1 rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            >
              <Tag className="size-3" /> Add tag
            </button>
          </div>
        </div>

        {/* Title + subtitle */}
        <div className="mt-10 flex flex-col gap-3">
          <Input
            placeholder="Untitled story…"
            className="h-auto border-none px-0 font-heading text-4xl font-semibold tracking-tight shadow-none focus-visible:ring-0 sm:text-5xl"
          />
          <Input
            placeholder="Add a subtitle…"
            className="h-auto border-none px-0 text-xl text-muted-foreground shadow-none focus-visible:ring-0"
          />
        </div>

        <div className="mt-8">
          <EditorToolbar />
        </div>

        {/* Body */}
        <div
          contentEditable
          suppressContentEditableWarning
          className="prose-article mt-8 min-h-[50vh] outline-none empty:before:text-muted-foreground empty:before:content-['Start_writing_your_story…']"
        />
      </main>
    </div>
  );
}
