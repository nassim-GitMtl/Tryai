import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EventStatus } from "@prisma/client";
import { EventCard } from "@/components/events/event-card";

export default async function HomePage() {
  const featured = await prisma.event.findMany({ where: { status: EventStatus.PUBLISHED }, take: 3, orderBy: { publishedAt: "desc" } });
  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6">
      <section className="rounded-2xl bg-slate-900 p-10 text-white">
        <h1 className="text-4xl font-bold">Plan and publish unforgettable outings.</h1>
        <p className="mt-3 max-w-2xl text-slate-200">A complete workflow for organizers, participants, and admins with controlled publication and approvals.</p>
        <Link className="mt-5 inline-block rounded bg-white px-4 py-2 text-slate-900" href="/events">Browse events</Link>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Featured Events</h2>
        <div className="grid gap-4 md:grid-cols-3">{featured.map((event) => <EventCard key={event.id} event={event} />)}</div>
      </section>
    </main>
  );
}
