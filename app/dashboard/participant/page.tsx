import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function ParticipantPage() {
  const session = await requireRole([Role.PARTICIPANT]);
  const requests = await prisma.participationRequest.findMany({ where: { userId: session.user.id }, include: { event: true } });
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Participant Dashboard</h1>
      <div className="space-y-2">{requests.map((r) => <div key={r.id} className="rounded border p-3">{r.event.title} — {r.status}</div>)}</div>
    </div>
  );
}
