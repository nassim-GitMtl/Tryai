import Link from "next/link";
import { auth } from "@/lib/auth";
import { logoutAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export async function Navbar() {
  const session = await auth();
  return (
    <nav className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="font-semibold">OutingsPro</Link>
        <div className="flex items-center gap-3">
          <Link href="/events">Events</Link>
          {session?.user ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <form action={logoutAction}><Button type="submit" variant="outline">Logout</Button></form>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
