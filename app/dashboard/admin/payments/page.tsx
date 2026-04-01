import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function AdminPaymentsPage() {
  await requireRole([Role.ADMIN]);
  const payments = await prisma.payment.findMany({ include: { event: true, organizer: true }, orderBy: { createdAt: "desc" } });
  return <div><h1 className="mb-3 text-xl font-semibold">Payments</h1><div className="space-y-2">{payments.map((p) => <div key={p.id} className="rounded border p-3">{p.organizer.email} • {p.event.title} • {p.status} • ${p.amount.toString()}</div>)}</div></div>;
}
