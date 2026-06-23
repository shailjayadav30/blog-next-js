export interface Author {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: Author;
  publishedAt: string;
  readingTime: number;
  views: number;
  likes: number;
  comments: number;
  featured?: boolean;
  trending?: boolean;
}

export const authors: Author[] = [
  {
    id: "a1",
    name: "Maya Sinclair",
    username: "mayasinclair",
    avatar: "https://i.pravatar.cc/150?img=47",
    bio: "Design systems lead writing about product craft, typography, and the spaces in between.",
    role: "Product Designer",
  },
  {
    id: "a2",
    name: "Daniel Ortega",
    username: "danielortega",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Backend engineer obsessed with distributed systems and good coffee.",
    role: "Staff Engineer",
  },
  {
    id: "a3",
    name: "Priya Nair",
    username: "priyanair",
    avatar: "https://i.pravatar.cc/150?img=32",
    bio: "Writing at the intersection of AI, ethics, and everyday life.",
    role: "Technology Writer",
  },
  {
    id: "a4",
    name: "Tomasz Wolski",
    username: "tomaszwolski",
    avatar: "https://i.pravatar.cc/150?img=15",
    bio: "Indie founder sharing lessons from building in public.",
    role: "Founder, Lighthouse",
  },
];

export const categories = [
  "Technology",
  "Design",
  "Productivity",
  "Startups",
  "Culture",
  "Health",
  "Travel",
  "Finance",
];

export const blogs: Blog[] = [
  {
    id: "1",
    slug: "the-quiet-art-of-product-craft",
    title: "The Quiet Art of Product Craft",
    subtitle:
      "Why the best products feel inevitable, and how small teams build that feeling on purpose.",
    excerpt:
      "Great craft is rarely loud. It shows up in the half-second of delight you didn't ask for and the friction you never noticed was missing.",
    coverImage: "https://picsum.photos/seed/product-craft/1200/800",
    category: "Design",
    tags: ["Design Systems", "Product", "Craft"],
    author: authors[0],
    publishedAt: "2026-06-02",
    readingTime: 8,
    views: 12400,
    likes: 842,
    comments: 56,
    featured: true,
  },
  {
    id: "2",
    slug: "rethinking-distributed-state-in-2026",
    title: "Rethinking Distributed State in 2026",
    subtitle: "A field guide to the patterns that finally make sense at scale.",
    excerpt:
      "We spent a decade fighting eventual consistency. Here's what changed, and what we'd tell our past selves.",
    coverImage: "https://picsum.photos/seed/distributed-state/1200/800",
    category: "Technology",
    tags: ["Systems", "Backend", "Scaling"],
    author: authors[1],
    publishedAt: "2026-06-10",
    readingTime: 12,
    views: 9800,
    likes: 631,
    comments: 41,
    featured: true,
    trending: true,
  },
  {
    id: "3",
    slug: "the-ai-essays-nobody-asked-for",
    title: "The AI Essays Nobody Asked For",
    subtitle: "On the strange new genre of writing we didn't choose.",
    excerpt:
      "Every week brings another think piece on artificial intelligence. This one tries, gently, to say something different.",
    coverImage: "https://picsum.photos/seed/ai-essays/1200/800",
    category: "Culture",
    tags: ["AI", "Essays", "Culture"],
    author: authors[2],
    publishedAt: "2026-06-14",
    readingTime: 6,
    views: 15200,
    likes: 1023,
    comments: 89,
    trending: true,
  },
  {
    id: "4",
    slug: "building-in-public-a-year-later",
    title: "Building in Public, A Year Later",
    subtitle: "What I'd actually repeat, and what I'd never do again.",
    excerpt:
      "A year of sharing revenue numbers, failed launches, and the occasional viral post. Here's the honest retrospective.",
    coverImage: "https://picsum.photos/seed/build-public/1200/800",
    category: "Startups",
    tags: ["Indie Hacking", "Startups", "Marketing"],
    author: authors[3],
    publishedAt: "2026-05-28",
    readingTime: 10,
    views: 7600,
    likes: 512,
    comments: 33,
  },
  {
    id: "5",
    slug: "a-designers-case-for-fewer-meetings",
    title: "A Designer's Case for Fewer Meetings",
    subtitle: "Calendar discipline as a design discipline.",
    excerpt:
      "Deep work doesn't happen between standups. Here's how our team cut meeting load by 60% without losing alignment.",
    coverImage: "https://picsum.photos/seed/fewer-meetings/1200/800",
    category: "Productivity",
    tags: ["Productivity", "Teams", "Focus"],
    author: authors[0],
    publishedAt: "2026-06-08",
    readingTime: 5,
    views: 6100,
    likes: 388,
    comments: 22,
    trending: true,
  },
  {
    id: "6",
    slug: "what-slow-travel-taught-me-about-software",
    title: "What Slow Travel Taught Me About Software",
    subtitle: "Lessons from three months without a roadmap.",
    excerpt:
      "Trading sprints for slow mornings changed how I think about shipping software — and about finishing anything at all.",
    coverImage: "https://picsum.photos/seed/slow-travel/1200/800",
    category: "Travel",
    tags: ["Travel", "Life", "Reflection"],
    author: authors[3],
    publishedAt: "2026-05-19",
    readingTime: 7,
    views: 5400,
    likes: 301,
    comments: 18,
  },
  {
    id: "7",
    slug: "the-real-cost-of-technical-debt",
    title: "The Real Cost of Technical Debt",
    subtitle: "It's not the code. It's the decisions you stop being able to make.",
    excerpt:
      "Technical debt isn't a code smell, it's an organizational tax. Here's how to make the invoice visible to everyone.",
    coverImage: "https://picsum.photos/seed/tech-debt/1200/800",
    category: "Technology",
    tags: ["Engineering", "Leadership"],
    author: authors[1],
    publishedAt: "2026-06-17",
    readingTime: 9,
    views: 8900,
    likes: 545,
    comments: 47,
  },
  {
    id: "8",
    slug: "money-habits-nobody-tells-freelancers",
    title: "Money Habits Nobody Tells Freelancers",
    subtitle: "The unglamorous spreadsheet work behind a stable freelance life.",
    excerpt:
      "Five years freelance and the thing that saved me wasn't a better client — it was a boring savings habit.",
    coverImage: "https://picsum.photos/seed/freelance-money/1200/800",
    category: "Finance",
    tags: ["Finance", "Freelance"],
    author: authors[2],
    publishedAt: "2026-05-30",
    readingTime: 6,
    views: 4300,
    likes: 256,
    comments: 14,
  },
];

export const featuredBlogs = blogs.filter((b) => b.featured);
export const trendingBlogs = blogs.filter((b) => b.trending);

export function getBlogBySlug(slug: string) {
  return blogs.find((b) => b.slug === slug);
}

export function getRelatedBlogs(slug: string, limit = 3) {
  const current = getBlogBySlug(slug);
  if (!current) return blogs.slice(0, limit);
  return blogs
    .filter((b) => b.slug !== slug && b.category === current.category)
    .concat(blogs.filter((b) => b.slug !== slug && b.category !== current.category))
    .slice(0, limit);
}

export const tableOfContents = [
  { id: "introduction", label: "Introduction", level: 1 },
  { id: "the-problem", label: "The problem with loud craft", level: 1 },
  { id: "what-changed", label: "What changed for us", level: 2 },
  { id: "small-decisions", label: "The small decisions that compound", level: 1 },
  { id: "closing-thoughts", label: "Closing thoughts", level: 1 },
];

export const dashboardStats = [
  { label: "Total Blogs", value: "48", change: "+4 this month", trend: "up" as const },
  { label: "Published", value: "36", change: "+2 this month", trend: "up" as const },
  { label: "Drafts", value: "12", change: "Unchanged", trend: "flat" as const },
  { label: "Total Views", value: "182.4K", change: "+12.3%", trend: "up" as const },
  { label: "Total Likes", value: "9,842", change: "+8.1%", trend: "up" as const },
];

export const recentDashboardBlogs = blogs.slice(0, 6).map((b, i) => ({
  ...b,
  status: i % 3 === 0 ? "Draft" : "Published",
}));

export const monthlyViews = [
  { month: "Jan", views: 4200 },
  { month: "Feb", views: 5100 },
  { month: "Mar", views: 4800 },
  { month: "Apr", views: 6300 },
  { month: "May", views: 7900 },
  { month: "Jun", views: 9100 },
];

export const currentUser: Author & {
  email: string;
  banner: string;
  joinedAt: string;
  socials: { label: string; href: string }[];
  stats: { label: string; value: string }[];
} = {
  id: "a1",
  name: "Maya Sinclair",
  username: "mayasinclair",
  email: "maya@inkwell.io",
  avatar: "https://i.pravatar.cc/150?img=47",
  banner: "https://picsum.photos/seed/profile-banner/1600/400",
  bio: "Design systems lead writing about product craft, typography, and the spaces in between. Previously at Linear, Figma.",
  role: "Product Designer",
  joinedAt: "March 2023",
  socials: [
    { label: "Twitter", href: "#" },
    { label: "Website", href: "#" },
    { label: "GitHub", href: "#" },
  ],
  stats: [
    { label: "Blogs", value: "48" },
    { label: "Followers", value: "12.8K" },
    { label: "Following", value: "186" },
    { label: "Total Views", value: "182.4K" },
  ],
};
