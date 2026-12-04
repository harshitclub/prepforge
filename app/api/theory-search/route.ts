import { NextResponse } from "next/server";
import { getTheoryQuestions } from "@/lib/theory";

export async function GET() {
  const questions = getTheoryQuestions();
  return NextResponse.json(questions, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
    }
  });
}
