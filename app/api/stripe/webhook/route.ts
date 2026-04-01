import { headers } from "next/headers";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) return new Response("Stripe not configured", { status: 200 });
  const stripe = new Stripe(key);
  const payload = await req.text();
  const sig = headers().get("stripe-signature") as string;
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(payload, sig, secret); } catch { return new Response("Invalid", { status: 400 }); }
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const eventId = session.metadata?.eventId;
    const organizerId = session.metadata?.organizerId;
    if (eventId && organizerId) {
      await prisma.payment.create({ data: { eventId, organizerId, amount: (session.amount_total || 0) / 100, provider: "stripe", status: "PAID", reference: session.id, paidAt: new Date() } });
      await prisma.event.update({ where: { id: eventId }, data: { paymentStatus: "PAID", status: "PENDING_ADMIN" } });
    }
  }
  return new Response("ok", { status: 200 });
}
