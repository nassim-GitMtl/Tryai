import Link from "next/link";
import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";

export default async function AdminPage() {
  await requireRole([Role.ADMIN]);
  return <div className="space-y-3"><h1 className="text-2xl font-semibold">Admin Dashboard</h1><div className="space-x-3"><Link className="underline" href="/dashboard/admin/events">Manage Events</Link><Link className="underline" href="/dashboard/admin/payments">Payments</Link><Link className="underline" href="/dashboard/admin/users">Users</Link></div></div>;
}
