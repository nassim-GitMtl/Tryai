"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginAction } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export function LoginForm() {
  const { register, handleSubmit } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  return <form action={loginAction} onSubmit={handleSubmit(() => {})} className="space-y-3"><Input placeholder="Email" {...register("email")} name="email" /><Input type="password" placeholder="Password" {...register("password")} name="password" /><Button type="submit">Login</Button></form>;
}
