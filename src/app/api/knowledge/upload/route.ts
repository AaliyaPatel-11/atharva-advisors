import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getAdminPassphrase } from "@/lib/knowledge";

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");
const MAX_BYTES = 2 * 1024 * 1024; // 2MB
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export async function POST(request: NextRequest) {
  const passphrase = request.headers.get("x-admin-passphrase") || "";
  if (passphrase !== getAdminPassphrase()) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid admin passphrase." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be smaller than 2 MB." },
        { status: 400 }
      );
    }

    const origExt = path.extname(file.name).toLowerCase();
    const ext = ALLOWED_EXT.has(origExt) ? origExt : ".jpg";
    const buffer = Buffer.from(await file.arrayBuffer());

    const safeBase = path
      .basename(file.name, origExt)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 36);

    const filename = `${safeBase || "article"}-${Date.now().toString(36)}${ext}`;

    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
      return NextResponse.json({ url: `/api/uploads/${filename}` }, { status: 201 });
    } catch {
      // Serverless environments (e.g., Vercel) have a read-only filesystem.
      // Return a data URL so uploaded images work immediately without external storage.
      const mime = file.type || MIME_MAP[ext] || "image/jpeg";
      const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl }, { status: 201 });
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
