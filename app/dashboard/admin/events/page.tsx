import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { reviewEventAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export default async function AdminEventsPage() {
  await requireRole([Role.ADMIN]);
  const events = await prisma.event.findMany({ include: { organizer: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">All Events</h1>
      {events.map((event) => (
        <div key={event.id} className="rounded border p-3 space-y-2">
          <p>{event.title} by {event.organizer.fullName} — {event.status}</p>
          <form action={async (fd) => {"use server"; await reviewEventAction(event.id, true, String(fd.get("note") || ""));}} className="flex gap-2"><input name="note" className="rounded border px-2" placeholder="Approval note" /><Button type="submit">Approve</Button></form>
          <form action={async (fd) => {"use server"; await reviewEventAction(event.id, false, String(fd.get("note") || ""));}} className="flex gap-2"><input name="note" className="rounded border px-2" placeholder="Rejection reason" /><Button variant="outline" type="submit">Reject</Button></form>
        </div>
      ))}
    </div>
  );
}
