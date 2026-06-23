import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark, Clock, Heart, MessageCircle, Share2 } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { BlogCard } from "@/components/blog-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  getBlogBySlug,
  getRelatedBlogs,
  tableOfContents,
} from "@/lib/placeholder-data";

export default async function BlogReadingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  const related = getRelatedBlogs(slug);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative">
          <div className="relative h-[42vh] min-h-[320px] w-full sm:h-[52vh]">
            <Image src={blog.coverImage} alt={blog.title} fill priority className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          </div>

          <div className="mx-auto -mt-24 max-w-3xl px-4 sm:px-6 lg:px-8">
            <Badge className="mb-4">{blog.category}</Badge>
            <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {blog.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{blog.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-11">
                  <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
                  <AvatarFallback>{blog.author.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="leading-tight">
                  <p className="font-medium text-foreground">{blog.author.name}</p>
                  <p className="text-sm text-muted-foreground">{blog.author.role}</p>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div className="flex flex-col text-sm text-muted-foreground">
                <span>
                  {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {blog.readingTime} min read
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Button variant="outline" className="gap-1.5">
                <Heart className="size-4" /> {blog.likes.toLocaleString()}
              </Button>
              <Button variant="outline" size="icon" aria-label="Bookmark">
                <Bookmark className="size-4" />
              </Button>
              <Button variant="outline" size="icon" aria-label="Share">
                <Share2 className="size-4" />
              </Button>
              <Button variant="ghost" className="gap-1.5 text-muted-foreground">
                <MessageCircle className="size-4" /> {blog.comments} comments
              </Button>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
            <article id="introduction" className="prose-article max-w-3xl">
              <p>
                Great craft is rarely loud. It shows up in the half-second of
                delight you didn&apos;t ask for, and the friction you never
                noticed was missing. This is the story of how a small team
                learned to notice both.
              </p>

              <h2 id="the-problem">The problem with loud craft</h2>
              <p>
                For years, our team measured quality by how impressive a demo
                looked. Animations got longer. Gradients got bolder. And
                somewhere along the way, we stopped asking whether any of it
                served the person actually using the product.
              </p>

              <blockquote>
                &ldquo;The best interfaces don&apos;t ask for your attention —
                they earn your trust quietly, one interaction at a time.&rdquo;
              </blockquote>

              <h3 id="what-changed">What changed for us</h3>
              <p>
                We started shipping smaller. Every release had to answer one
                question: does this remove friction, or just add polish? The
                difference sounds subtle, but it reshaped our entire roadmap.
              </p>

              <div className="relative my-6 aspect-[16/9] w-full overflow-hidden rounded-xl">
                <Image
                  src="https://picsum.photos/seed/article-inline/1000/600"
                  alt="Team reviewing a design system"
                  fill
                  className="object-cover"
                />
              </div>

              <h2 id="small-decisions">The small decisions that compound</h2>
              <p>Three habits made the biggest difference for us:</p>
              <ul>
                <li>Writing the empty state before the happy path.</li>
                <li>Designing the loading skeleton alongside the final layout.</li>
                <li>Testing every flow with the keyboard, not just the mouse.</li>
              </ul>

              <p>
                None of these are glamorous. None of them will headline a
                conference talk. But together, they&apos;re the difference
                between a product that feels considered and one that just
                feels finished.
              </p>

              <pre>
                <code>{`function focusFirstInvalidField(form) {
  const invalid = form.querySelector("[aria-invalid='true']");
  invalid?.focus();
}`}</code>
              </pre>

              <p>
                A single line of code like this rarely gets praised. But it&apos;s
                the kind of detail that makes a product feel like it was made
                by people who cared.
              </p>

              <h2 id="closing-thoughts">Closing thoughts</h2>
              <p>
                Quiet craft doesn&apos;t trend on social media. It compounds
                instead — in retention, in trust, and in the kind of quiet
                loyalty that no marketing budget can buy.
              </p>
            </article>

            {/* Sidebar */}
            <aside className="flex flex-col gap-8">
              <div>
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Table of contents
                </h4>
                <nav className="flex flex-col gap-2 border-l border-border pl-4 text-sm">
                  {tableOfContents.map((item) => (
                    <Link
                      key={item.id}
                      href={`#${item.id}`}
                      className={
                        item.level === 2
                          ? "ml-3 text-muted-foreground hover:text-foreground"
                          : "text-foreground/80 hover:text-foreground"
                      }
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <Separator />

              <div>
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Related articles
                </h4>
                <div className="flex flex-col gap-4">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/blog/${r.slug}`}
                      className="group flex gap-3 rounded-lg"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                        <Image src={r.coverImage} alt={r.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-snug text-foreground group-hover:text-primary line-clamp-2">
                          {r.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {r.readingTime} min read
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* More from author */}
        <section className="border-t border-border/60 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="font-heading mb-6 text-2xl font-semibold tracking-tight">
              More stories you might like
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <BlogCard key={r.id} blog={r} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
