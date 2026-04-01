import { notFound } from "next/navigation";
import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { EventForm } from "@/components/forms/event-form";

export default async function EditEventPage({ params }: { params: { id: string } }) {
  const session = await requireRole([Role.ORGANIZER]);
  const event = await prisma.event.findUnique({ where: { id: params.id } });
  if (!event || event.organizerId !== session.user.id) notFound();
  return <div><h1 className="mb-4 text-2xl">Edit Event</h1><EventForm event={event} /></div>;
}
