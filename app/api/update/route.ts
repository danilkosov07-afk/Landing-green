import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "site.json");

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const file = await fs.readFile(filePath, "utf-8");
    return new NextResponse(file, {
      headers: { "content-type": "application/json" },
    });
  } catch (error) {
    console.error("GET /api/update error:", error);
    return NextResponse.json({ error: "Data not found" }, { status: 404 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), "utf-8");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("POST /api/update error:", error);
    return NextResponse.json({ error: "Failed to save data" }, { status: 500 });
  }
}
