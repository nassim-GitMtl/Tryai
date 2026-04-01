import { PrismaClient, Role, EventStatus, PaymentStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const organizerPassword = await bcrypt.hash("organizer123", 10);
  const participantPassword = await bcrypt.hash("participant123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { fullName: "System Admin", email: "admin@example.com", passwordHash: adminPassword, role: Role.ADMIN }
  });

  const organizer = await prisma.user.upsert({
    where: { email: "organizer@example.com" },
    update: {},
    create: { fullName: "Demo Organizer", email: "organizer@example.com", passwordHash: organizerPassword, role: Role.ORGANIZER }
  });

  await prisma.user.upsert({
    where: { email: "participant@example.com" },
    update: {},
    create: { fullName: "Demo Participant", email: "participant@example.com", passwordHash: participantPassword, role: Role.PARTICIPANT }
  });

  const event = await prisma.event.upsert({
    where: { slug: "golden-gate-sunrise-hike" },
    update: {},
    create: {
      organizerId: organizer.id,
      reviewedById: admin.id,
      title: "Golden Gate Sunrise Hike",
      slug: "golden-gate-sunrise-hike",
      summary: "Start your morning with a guided coastal hike.",
      description: "A curated sunrise outing with coffee stop and professional guide.",
      city: "San Francisco",
      address: "Lands End Trailhead",
      category: "Hiking",
      tags: ["outdoor", "sunrise", "beginner"],
      capacity: 20,
      price: 35,
      publicationFee: 10,
      startsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
      status: EventStatus.PUBLISHED,
      paymentStatus: PaymentStatus.PAID,
      publishedAt: new Date(),
      image: "https://images.unsplash.com/photo-1464822759844-d150baec0494"
    }
  });

  await prisma.payment.create({
    data: {
      eventId: event.id,
      organizerId: organizer.id,
      amount: 10,
      provider: "seed",
      status: PaymentStatus.PAID,
      reference: "seed-payment",
      paidAt: new Date()
    }
  });
}

main().finally(() => prisma.$disconnect());
