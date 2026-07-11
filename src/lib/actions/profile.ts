"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/actions/auth";
import { journeys } from "@/lib/roadmaps/journeys";

export type ProfileState = { error?: string };

export async function saveProfile(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const session = await requireUser();

  const nationality = String(formData.get("nationality") ?? "").trim();
  const journey = String(formData.get("journey") ?? "");
  const status = String(formData.get("status") ?? "");
  const city = String(formData.get("city") ?? "").trim() || null;
  const keyDateRaw = String(formData.get("keyDate") ?? "");

  if (!nationality) return { error: "nationality_required" };
  if (!journeys[journey]) return { error: "invalid_journey" };
  if (!["in_portugal", "abroad"].includes(status)) return { error: "invalid_status" };

  let keyDate: Date | null = null;
  if (keyDateRaw) {
    const parsed = new Date(keyDateRaw);
    if (isNaN(parsed.getTime())) return { error: "invalid_date" };
    keyDate = parsed;
  }

  const data = { nationality, journey, status, city, keyDate };
  await db.profile.upsert({
    where: { userId: session.userId },
    create: { userId: session.userId, ...data },
    update: data,
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function toggleStep(stepId: string, journey: string) {
  const session = await requireUser();

  const existing = await db.userTask.findUnique({
    where: { userId_stepId: { userId: session.userId, stepId } },
  });

  if (existing) {
    await db.userTask.update({
      where: { id: existing.id },
      data: {
        completed: !existing.completed,
        completedAt: existing.completed ? null : new Date(),
      },
    });
  } else {
    await db.userTask.create({
      data: {
        userId: session.userId,
        stepId,
        journey,
        completed: true,
        completedAt: new Date(),
      },
    });
  }

  revalidatePath("/dashboard");
}
