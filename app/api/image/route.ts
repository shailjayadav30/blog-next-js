import { connectToDb } from "@/lib/db";

export async function GET() {
  try {
    await connectToDb();
  } catch (error) {
    console.log("error");
  }
}
