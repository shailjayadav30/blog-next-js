import Link from "next/link";
import { Feather } from "lucide-react";

import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Browse Blog", href: "/blog" },
      { label: "Write a Story", href: "/createBlog" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Guidelines", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Feather className="size-4" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight">
                Inkwell
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              A quiet, premium place to read and publish stories worth your
              time.
            </p>
            <div className="mt-2 flex items-center gap-3 text-muted-foreground">
              <Link href="#" aria-label="Twitter" className="hover:text-foreground">
                <TwitterIcon className="size-4" />
              </Link>
              <Link href="#" aria-label="GitHub" className="hover:text-foreground">
                <GithubIcon className="size-4" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="hover:text-foreground">
                <LinkedinIcon className="size-4" />
              </Link>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h4 className="text-sm font-semibold text-foreground">{group.title}</h4>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Inkwell. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with care for writers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
