import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await auth();
  const user = await prisma.user.findUnique({ where: { id: session!.user.id } });
  return <div><h1 className="text-xl font-semibold">Profile</h1><p>{user?.fullName}</p><p>{user?.email}</p><p>{user?.role}</p></div>;
}
