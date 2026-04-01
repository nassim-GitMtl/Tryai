"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerAction } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ fullName: z.string().min(2), email: z.string().email(), password: z.string().min(6), role: z.enum(["PARTICIPANT", "ORGANIZER"]) });

export function RegisterForm() {
  const { register, handleSubmit } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { role: "PARTICIPANT" } });
  return (
    <form action={registerAction} onSubmit={handleSubmit(() => {})} className="space-y-3">
      <Input placeholder="Full name" {...register("fullName")} name="fullName" />
      <Input placeholder="Email" {...register("email")} name="email" />
      <Input type="password" placeholder="Password" {...register("password")} name="password" />
      <select className="w-full rounded-md border px-3 py-2" {...register("role")} name="role"><option value="PARTICIPANT">Participant</option><option value="ORGANIZER">Organizer</option></select>
      <Button type="submit">Create account</Button>
    </form>
  );
}
