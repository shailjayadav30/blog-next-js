import Link from "next/link";
import { Feather, Quote } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";

export function AuthShell({
  children,
  quote = "Inkwell gave my writing a home that actually feels like mine. The editor disappears, and only the words are left.",
  author = "Priya Nair, Technology Writer",
}: {
  children: React.ReactNode;
  quote?: string;
  author?: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative flex flex-col justify-between p-8 sm:p-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Feather className="size-4" />
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              Inkwell
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          {children}
        </div>

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Inkwell. All rights reserved.
        </p>
      </div>

      <div className="relative hidden flex-col justify-end overflow-hidden bg-primary p-12 lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.1),transparent_55%)]" />
        <Quote className="relative size-10 text-primary-foreground/40" />
        <p className="relative mt-4 max-w-md font-heading text-2xl leading-relaxed text-primary-foreground">
          {quote}
        </p>
        <p className="relative mt-4 text-sm text-primary-foreground/70">{author}</p>
      </div>
    </div>
  );
}
