"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PaymentStatus, ParticipationStatus, Role } from "@prisma/client";
import { auth, signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { eventSchema, registerSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function registerAction(formData: FormData) {
  const data = registerSchema.parse(Object.fromEntries(formData));
  const passwordHash = await bcrypt.hash(data.password, 10);
  await prisma.user.create({ data: { ...data, passwordHash, role: data.role as Role } });
  await signIn("credentials", { email: data.email, password: data.password, redirectTo: "/dashboard" });
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  await signIn("credentials", { email, password, redirectTo: "/dashboard" });
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}

export async function saveEventAction(formData: FormData, eventId?: string) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== Role.ORGANIZER) throw new Error("Unauthorized");

  const parsed = eventSchema.parse(Object.fromEntries(formData));
  const payload = {
    ...parsed,
    tags: parsed.tags ? parsed.tags.split(",").map((t) => t.trim()) : [],
    slug: slugify(parsed.title),
    startsAt: new Date(parsed.startsAt),
    endsAt: new Date(parsed.endsAt),
    organizerId: session.user.id,
    status: "DRAFT" as const
  };

  if (eventId) {
    await prisma.event.update({ where: { id: eventId, organizerId: session.user.id }, data: payload });
  } else {
    await prisma.event.create({ data: payload });
  }
  revalidatePath("/dashboard/organizer");
  redirect("/dashboard/organizer");
}

export async function requestJoinAction(eventId: string, message?: string) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== Role.PARTICIPANT) throw new Error("Unauthorized");
  await prisma.participationRequest.upsert({
    where: { userId_eventId: { userId: session.user.id, eventId } },
    update: { status: ParticipationStatus.PENDING, message },
    create: { eventId, userId: session.user.id, message }
  });
  revalidatePath("/dashboard/participant");
}

export async function reviewParticipationAction(id: string, status: "ACCEPTED" | "REJECTED") {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== Role.ORGANIZER) throw new Error("Unauthorized");

  const req = await prisma.participationRequest.findUnique({ where: { id }, include: { event: true } });
  if (!req || req.event.organizerId !== session.user.id) throw new Error("Unauthorized");

  if (status === "ACCEPTED") {
    const accepted = await prisma.participationRequest.count({ where: { eventId: req.eventId, status: ParticipationStatus.ACCEPTED } });
    if (accepted >= req.event.capacity) throw new Error("Event is at capacity");
  }

  await prisma.participationRequest.update({ where: { id }, data: { status, reviewedAt: new Date() } });
  revalidatePath("/dashboard/organizer");
}

export async function markPaymentPaidAction(eventId: string) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== Role.ORGANIZER) throw new Error("Unauthorized");
  const event = await prisma.event.findUnique({ where: { id: eventId } });
  if (!event || event.organizerId !== session.user.id) throw new Error("Unauthorized");

  await prisma.payment.create({
    data: {
      eventId,
      organizerId: session.user.id,
      amount: event.publicationFee,
      provider: process.env.STRIPE_SECRET_KEY ? "stripe" : "dev-mock",
      status: PaymentStatus.PAID,
      reference: `mock_${Date.now()}`,
      paidAt: new Date()
    }
  });
  await prisma.event.update({ where: { id: eventId }, data: { paymentStatus: PaymentStatus.PAID, status: "PENDING_ADMIN" } });
  revalidatePath("/dashboard/organizer");
}

export async function reviewEventAction(eventId: string, approve: boolean, note?: string) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== Role.ADMIN) throw new Error("Unauthorized");
  await prisma.event.update({
    where: { id: eventId },
    data: {
      reviewedById: session.user.id,
      adminNote: note,
      status: approve ? "PUBLISHED" : "REJECTED",
      publishedAt: approve ? new Date() : null
    }
  });
  revalidatePath("/dashboard/admin/events");
}
