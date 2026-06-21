import Blog from "@/model/Blog";
import { NextRequest, NextResponse } from "next/server";
import { connectToDb } from "@/lib/db";
import slugify from "slugify";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
export async function POST(request: NextRequest) {
  try {
    const { title, subTitle, image, author, published, content } =
      await request.json();

    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!title) {
      return NextResponse.json({
        error: "Title is required",
      });
    }
    if (!content) {
      return NextResponse.json({
        error: "Content is required",
      });
    }
    if (!author) {
      return NextResponse.json({
        error: "author is    required",
      });
    }

    await connectToDb();
    const slug = slugify(title, {
      lower: true,
      strict: true,
    });
    const blog = await Blog.create({
      title,
      subTitle,
      image,
      content,
      slug,
      author: session.user.id,
      published,
    });

    return NextResponse.json(
      {
        message: "Blog created successfully",
        blog,
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("error in saving blog", error);
    return NextResponse.json(
      {
        error: "Error in saving blog",
      },
      { status: 400 },
    );
  }
}
