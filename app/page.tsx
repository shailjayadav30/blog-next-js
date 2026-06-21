"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div>
      <button onClick={() => router.push("./createBlog")}>Create Blog</button>
    </div>
  );
}
