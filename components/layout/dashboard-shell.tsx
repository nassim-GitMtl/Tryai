import Link from "next/link";

export function DashboardShell({ role, children }: { role: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-65px)] md:grid-cols-[220px_1fr]">
      <aside className="border-r p-4">
        <p className="mb-3 text-sm text-muted-foreground">{role}</p>
        <nav className="space-y-2 text-sm">
          <Link className="block" href="/dashboard">Overview</Link>
          <Link className="block" href="/dashboard/profile">Profile</Link>
          {role === "ORGANIZER" && <Link className="block" href="/dashboard/organizer">Organizer Panel</Link>}
          {role === "PARTICIPANT" && <Link className="block" href="/dashboard/participant">Participant Panel</Link>}
          {role === "ADMIN" && <Link className="block" href="/dashboard/admin">Admin Panel</Link>}
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
