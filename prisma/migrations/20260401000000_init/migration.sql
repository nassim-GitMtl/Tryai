-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'ORGANIZER', 'PARTICIPANT');
CREATE TYPE "EventStatus" AS ENUM ('DRAFT', 'PENDING_PAYMENT', 'PENDING_ADMIN', 'PUBLISHED', 'REJECTED', 'ARCHIVED');
CREATE TYPE "ParticipationStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED');
CREATE TYPE "PaymentStatus" AS ENUM ('UNPAID', 'PENDING', 'PAID', 'FAILED');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  "role" "Role" NOT NULL,
  "bio" TEXT,
  "avatar" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "Event" (
  "id" TEXT PRIMARY KEY,
  "organizerId" TEXT NOT NULL,
  "reviewedById" TEXT,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "summary" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "city" TEXT NOT NULL,
  "address" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "tags" TEXT[] NOT NULL,
  "image" TEXT,
  "capacity" INTEGER NOT NULL,
  "price" DECIMAL(10,2) NOT NULL,
  "publicationFee" DECIMAL(10,2) NOT NULL,
  "startsAt" TIMESTAMP(3) NOT NULL,
  "endsAt" TIMESTAMP(3) NOT NULL,
  "status" "EventStatus" NOT NULL DEFAULT 'DRAFT',
  "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'UNPAID',
  "adminNote" TEXT,
  "publishedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "ParticipationRequest" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "eventId" TEXT NOT NULL,
  "message" TEXT,
  "status" "ParticipationStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3)
);

CREATE TABLE "Payment" (
  "id" TEXT PRIMARY KEY,
  "eventId" TEXT NOT NULL,
  "organizerId" TEXT NOT NULL,
  "amount" DECIMAL(10,2) NOT NULL,
  "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
  "provider" TEXT NOT NULL,
  "reference" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "paidAt" TIMESTAMP(3)
);

ALTER TABLE "Event" ADD CONSTRAINT "Event_organizerId_fkey" FOREIGN KEY ("organizerId") REFERENCES "User"("id");
ALTER TABLE "Event" ADD CONSTRAINT "Event_reviewedById_fkey" FOREIGN KEY ("reviewedById") REFERENCES "User"("id");
ALTER TABLE "ParticipationRequest" ADD CONSTRAINT "ParticipationRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id");
ALTER TABLE "ParticipationRequest" ADD CONSTRAINT "ParticipationRequest_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id");
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id");
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_organizerId_fkey" FOREIGN KEY ("organizerId") REFERENCES "User"("id");

CREATE UNIQUE INDEX "ParticipationRequest_userId_eventId_key" ON "ParticipationRequest"("userId", "eventId");
CREATE INDEX "Event_status_idx" ON "Event"("status");
CREATE INDEX "Event_city_idx" ON "Event"("city");
CREATE INDEX "Event_category_idx" ON "Event"("category");
