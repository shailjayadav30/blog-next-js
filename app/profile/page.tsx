import Image from "next/image";
import { Globe, MapPin, Pencil } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { BlogCard } from "@/components/blog-card";
import { EmptyState } from "@/components/empty-state";
import { GithubIcon, TwitterIcon } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { blogs, currentUser } from "@/lib/placeholder-data";

const socialIcons = { Twitter: TwitterIcon, Website: Globe, GitHub: GithubIcon } as const;

export default function ProfilePage() {
  const authoredBlogs = blogs.slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Banner */}
        <div className="relative h-48 w-full sm:h-64">
          <Image src={currentUser.banner} alt="Profile banner" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <Avatar className="size-24 ring-4 ring-background">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <div className="pb-1">
                <h1 className="font-heading text-2xl font-semibold tracking-tight">
                  {currentUser.name}
                </h1>
                <p className="text-sm text-muted-foreground">@{currentUser.username}</p>
              </div>
            </div>
            <Button variant="outline" className="gap-1.5">
              <Pencil className="size-4" /> Edit profile
            </Button>
          </div>

          <p className="mt-4 max-w-2xl text-muted-foreground">{currentUser.bio}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" /> San Francisco, CA
            </span>
            <span>Joined {currentUser.joinedAt}</span>
            <div className="flex items-center gap-3">
              {currentUser.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <a key={social.label} href={social.href} className="hover:text-foreground" aria-label={social.label}>
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {currentUser.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card px-4 py-3 text-center"
              >
                <p className="font-heading text-xl font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <Separator className="my-8" />

          <Tabs defaultValue="stories">
            <TabsList>
              <TabsTrigger value="stories">Stories</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="edit">Edit profile</TabsTrigger>
            </TabsList>

            <TabsContent value="stories" className="mt-6">
              {authoredBlogs.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {authoredBlogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No stories yet"
                  description="When this writer publishes a story, it will show up here."
                />
              )}
            </TabsContent>

            <TabsContent value="about" className="mt-6 max-w-2xl">
              <p className="text-muted-foreground">
                {currentUser.name} is a {currentUser.role.toLowerCase()} writing about
                design systems, product craft, and the small decisions that
                shape great software. Previously at Linear and Figma.
              </p>
            </TabsContent>

            <TabsContent value="edit" className="mt-6 max-w-xl">
              <form className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="display-name">Display name</Label>
                  <Input id="display-name" defaultValue={currentUser.name} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" defaultValue={currentUser.username} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea id="bio" rows={4} defaultValue={currentUser.bio} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="website">Website</Label>
                  <Input id="website" placeholder="https://yoursite.com" />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Save changes</Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
