import Link from "next/link";
import { Event } from "@prisma/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function EventCard({ event }: { event: Event }) {
  return (
    <Card>
      <div className="space-y-2">
        <div className="flex items-center justify-between"><h3 className="font-semibold">{event.title}</h3><Badge>{event.category}</Badge></div>
        <p className="text-sm text-muted-foreground">{event.summary}</p>
        <p className="text-xs">{event.city} • ${event.price.toString()}</p>
        <Link className="text-sm underline" href={`/events/${event.slug}`}>View details</Link>
      </div>
    </Card>
  );
}
