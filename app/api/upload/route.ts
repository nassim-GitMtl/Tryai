import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  const data = await req.formData();
  const file = data.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Invalid file" }, { status: 400 });
  const bytes = Buffer.from(await file.arrayBuffer());
  await mkdir(path.join(process.cwd(), "public/uploads"), { recursive: true });
  const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
  await writeFile(path.join(process.cwd(), "public/uploads", filename), bytes);
  return NextResponse.json({ url: `/uploads/${filename}` });
}
