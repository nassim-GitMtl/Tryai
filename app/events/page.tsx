import { prisma } from "@/lib/prisma";
import { EventStatus } from "@prisma/client";
import { EventCard } from "@/components/events/event-card";

export default async function EventsPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const events = await prisma.event.findMany({
    where: {
      status: EventStatus.PUBLISHED,
      title: searchParams.keyword ? { contains: searchParams.keyword, mode: "insensitive" } : undefined,
      city: searchParams.city ? { equals: searchParams.city, mode: "insensitive" } : undefined,
      category: searchParams.category ? { equals: searchParams.category, mode: "insensitive" } : undefined,
      startsAt: searchParams.date ? { gte: new Date(searchParams.date) } : undefined,
      price: searchParams.price ? { lte: Number(searchParams.price) } : undefined
    },
    orderBy: { startsAt: "asc" }
  });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">Events</h1>
      <form className="my-4 grid gap-2 md:grid-cols-5">
        <input className="rounded border px-3 py-2" name="keyword" placeholder="Keyword" defaultValue={searchParams.keyword} />
        <input className="rounded border px-3 py-2" name="city" placeholder="City" defaultValue={searchParams.city} />
        <input className="rounded border px-3 py-2" name="category" placeholder="Category" defaultValue={searchParams.category} />
        <input className="rounded border px-3 py-2" type="number" name="price" placeholder="Max price" defaultValue={searchParams.price} />
        <input className="rounded border px-3 py-2" type="date" name="date" defaultValue={searchParams.date} />
      </form>
      <div className="grid gap-4 md:grid-cols-3">{events.map((event) => <EventCard key={event.id} event={event} />)}</div>
    </main>
  );
}
