import { connectToDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

import User from "@/model/User";

export async function POST(request: NextRequest) {
  try {
    const { email, password, userName } = await request.json();
    if (!email || !password || !userName) {
      return NextResponse.json(
        { error: "Email  and password required " },
        { status: 400 },
      );
    }

    await connectToDb();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User allready exists" },
        { status: 400 },
      );
    }

    const registeredUser = await User.create({
      userName,
      email,
      password,
    });
    console.log("user", registeredUser);
    return NextResponse.json(
      { message: "User registered successfully " },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error in registering user", error);
    return NextResponse.json(
      { error: "Failed to register user" },
      { status: 400 },
    );
  }
}
