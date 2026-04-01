import { Role } from "@prisma/client";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function AdminUsersPage() {
  await requireRole([Role.ADMIN]);
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return <div><h1 className="mb-3 text-xl font-semibold">Users</h1><div className="space-y-2">{users.map((u) => <div key={u.id} className="rounded border p-3">{u.fullName} • {u.email} • {u.role}</div>)}</div></div>;
}
