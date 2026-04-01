import Link from "next/link";
import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { markPaymentPaidAction, reviewParticipationAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export default async function OrganizerPage() {
  const session = await requireRole([Role.ORGANIZER]);
  const events = await prisma.event.findMany({ where: { organizerId: session.user.id }, include: { participationReqs: true }, orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">Organizer Dashboard</h1><Link className="underline" href="/dashboard/organizer/events/new">Create Event</Link></div>
      {events.map((event) => {
        const accepted = event.participationReqs.filter((p) => p.status === "ACCEPTED").length;
        const pending = event.participationReqs.filter((p) => p.status === "PENDING").length;
        return (
          <div key={event.id} className="rounded border p-4 space-y-2">
            <div className="flex justify-between"><p className="font-medium">{event.title}</p><p>{event.status}</p></div>
            <p className="text-sm">Accepted: {accepted}, Pending: {pending}, Remaining: {event.capacity - accepted}</p>
            <div className="flex gap-2">
              <Link href={`/dashboard/organizer/events/${event.id}/edit`} className="underline">Edit</Link>
              {event.paymentStatus !== "PAID" && <form action={markPaymentPaidAction.bind(null, event.id)}><Button type="submit">Pay publication fee</Button></form>}
            </div>
            <div className="space-y-2">
              {event.participationReqs.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded bg-slate-50 p-2">
                  <span>{p.status} request</span>
                  <div className="flex gap-2">
                    <form action={reviewParticipationAction.bind(null, p.id, "ACCEPTED")}><Button type="submit">Accept</Button></form>
                    <form action={reviewParticipationAction.bind(null, p.id, "REJECTED")}><Button variant="outline" type="submit">Reject</Button></form>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
