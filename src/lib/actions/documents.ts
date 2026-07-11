"use server";

import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/actions/auth";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
]);

const CATEGORIES = ["passport", "ar_card", "nif", "niss", "receipt", "other"];

export type DocumentState = { error?: string; ok?: boolean };

export async function addDocument(
  _prev: DocumentState,
  formData: FormData
): Promise<DocumentState> {
  const session = await requireUser();

  const name = String(formData.get("name") ?? "").trim();
  const categoryRaw = String(formData.get("category") ?? "other");
  const category = CATEGORIES.includes(categoryRaw) ? categoryRaw : "other";
  const expiresAtRaw = String(formData.get("expiresAt") ?? "");
  const file = formData.get("file") as File | null;

  if (!name) return { error: "name_required" };

  let expiresAt: Date | null = null;
  if (expiresAtRaw) {
    const parsed = new Date(expiresAtRaw);
    if (!isNaN(parsed.getTime())) expiresAt = parsed;
  }

  let fileName: string | null = null;
  let mimeType: string | null = null;
  let size: number | null = null;

  if (file && file.size > 0) {
    if (file.size > MAX_FILE_SIZE) return { error: "file_too_large" };
    if (!ALLOWED_TYPES.has(file.type)) return { error: "invalid_file_type" };

    const ext = path.extname(file.name).slice(0, 10) || "";
    fileName = `${crypto.randomUUID()}${ext}`;
    mimeType = file.type;
    size = file.size;

    await mkdir(UPLOAD_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOAD_DIR, fileName), buffer);
  }

  await db.document.create({
    data: {
      userId: session.userId,
      name,
      category,
      expiresAt,
      fileName,
      mimeType,
      size,
    },
  });

  revalidatePath("/documents");
  return { ok: true };
}

export async function deleteDocument(id: string) {
  const session = await requireUser();

  const doc = await db.document.findUnique({ where: { id } });
  if (!doc || doc.userId !== session.userId) return;

  if (doc.fileName) {
    await unlink(path.join(UPLOAD_DIR, doc.fileName)).catch(() => {});
  }
  await db.document.delete({ where: { id } });

  revalidatePath("/documents");
}
