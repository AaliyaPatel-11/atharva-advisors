import { NextRequest, NextResponse } from "next/server";
import {
  getAdminPassphrase,
  readKnowledgeArticles,
  writeKnowledgeArticles,
} from "@/lib/knowledge";

export const dynamic = "force-dynamic";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const passphrase = request.headers.get("x-admin-passphrase") || "";
  if (passphrase !== getAdminPassphrase()) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid Knowledge Centre admin passphrase." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const existing = await readKnowledgeArticles();
  const filtered = existing.filter((a) => a.id !== id);

  if (filtered.length === existing.length) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  await writeKnowledgeArticles(filtered);
  return NextResponse.json({ deletedId: id });
}
