import { NextRequest, NextResponse } from "next/server";
import {
  getAdminPassphrase,
  isValidCategory,
  KnowledgeArticle,
  readKnowledgeArticles,
  writeKnowledgeArticles,
} from "@/lib/knowledge";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const articles = await readKnowledgeArticles();

  if (category && category !== "All") {
    const filtered = articles.filter(
      (a) => a.category.toLowerCase() === category.toLowerCase()
    );
    return NextResponse.json({ articles: filtered });
  }

  return NextResponse.json({ articles });
}

export async function POST(request: NextRequest) {
  const passphrase = request.headers.get("x-admin-passphrase") || "";
  if (passphrase !== getAdminPassphrase()) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid Knowledge Centre admin passphrase." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const category = String(body.category || "").trim();
    const summary = String(body.summary || "").trim();
    const content = String(body.content || "").trim();
    const tag = String(body.tag || "Thought Leadership").trim();
    const author = String(body.author || "Atharva Advisory Desk").trim();
    const image = String(body.image || "/images/tax-planning.jpg").trim();
    const publishedAt =
      String(body.publishedAt || "").trim() || new Date().toISOString().slice(0, 10);

    if (!title || !summary || !content) {
      return NextResponse.json(
        { error: "Title, summary, and content are required." },
        { status: 400 }
      );
    }

    if (!isValidCategory(category)) {
      return NextResponse.json(
        {
          error:
            "Category must be Direct tax, Indirect tax, or Customs and International Trade Advisory.",
        },
        { status: 400 }
      );
    }

    const words = content.split(/\s+/).filter(Boolean).length;
    const readMinutes = Math.max(2, Math.ceil(words / 180));
    const slugBase = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);

    const newArticle: KnowledgeArticle = {
      id: `${slugBase || "insight"}-${Date.now().toString(36)}`,
      title,
      category,
      tag,
      author,
      publishedAt,
      readTime: `${readMinutes} min read`,
      image,
      summary,
      content,
    };

    const existing = await readKnowledgeArticles();
    const updated = [newArticle, ...existing];
    await writeKnowledgeArticles(updated);

    return NextResponse.json({ article: newArticle }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
