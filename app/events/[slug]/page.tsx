import { notFound } from "next/navigation";
import { EventStatus, Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { requestJoinAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export default async function EventDetail({ params }: { params: { slug: string } }) {
  const event = await prisma.event.findUnique({ where: { slug: params.slug } });
  if (!event || event.status !== EventStatus.PUBLISHED) notFound();
  const session = await auth();

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="text-3xl font-semibold">{event.title}</h1>
      <p>{event.description}</p>
      <div className="text-sm text-muted-foreground">{event.city} • {event.address} • ${event.price.toString()}</div>
      {session?.user && (session.user as any).role === Role.PARTICIPANT ? (
        <form action={async (fd) => {"use server"; await requestJoinAction(event.id, String(fd.get("message") || ""));}} className="space-y-2">
          <textarea name="message" className="w-full rounded border p-2" placeholder="Optional message" />
          <Button type="submit">Request to join</Button>
        </form>
      ) : <p className="text-sm">Login as participant to request joining.</p>}
    </main>
  );
}
