import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p>Welcome, {session?.user?.name}.</p>
      {role === "ORGANIZER" && <Link href="/dashboard/organizer" className="underline">Go to organizer area</Link>}
      {role === "PARTICIPANT" && <Link href="/dashboard/participant" className="underline">Go to participant area</Link>}
      {role === "ADMIN" && <Link href="/dashboard/admin" className="underline">Go to admin area</Link>}
    </div>
  );
}
