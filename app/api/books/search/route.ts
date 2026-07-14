import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { searchBooks } from "@/lib/books-api";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const query = request.nextUrl.searchParams.get("q") ?? "";

  try {
    const results = await searchBooks(query);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { error: "Book search is unavailable right now. Try again shortly, or add the book manually." },
      { status: 502 }
    );
  }
}
