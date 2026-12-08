import { NextRequest, NextResponse } from "next/server";
import { getAdminPassphrase } from "@/lib/knowledge";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const passphrase = String(body.passphrase || "");
    if (passphrase === getAdminPassphrase()) {
      return NextResponse.json({ valid: true });
    }
    return NextResponse.json({ valid: false }, { status: 401 });
  } catch {
    return NextResponse.json({ valid: false }, { status: 400 });
  }
}
