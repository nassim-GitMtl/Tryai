import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { EventForm } from "@/components/forms/event-form";

export default async function NewEventPage() {
  await requireRole([Role.ORGANIZER]);
  return <div><h1 className="mb-4 text-2xl">Create Event</h1><EventForm /></div>;
}
