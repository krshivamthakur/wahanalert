import { PrismaClient } from "@prisma/client";
import crypto from "node:crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@wahanalert.in" },
    update: {},
    create: {
      email: "admin@wahanalert.in",
      name: "Platform Admin",
      passwordHash: hashPassword("Admin@123456"),
      role: "ADMIN",
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: "owner@wahanalert.in" },
    update: {},
    create: {
      email: "owner@wahanalert.in",
      name: "Demo Owner",
      passwordHash: hashPassword("DemoOwner@123"),
      role: "OWNER",
      ownerProfile: {
        create: {
          city: "Patna",
          companyName: "Patna Logistics & Safety",
          phone: "+91-9876543210",
        },
      },
      notificationPreference: {
        create: {
          pushEnabled: true,
          emailEnabled: true,
          smsEnabled: false,
          whatsappEnabled: false,
        },
      },
    },
  });

  await prisma.qRCode.upsert({
    where: { token: "WA-VEH-DEMO01" },
    update: {},
    create: {
      userId: owner.id,
      token: "WA-VEH-DEMO01",
      category: "VEHICLE",
      displayName: "BR-01-AB-1234 (Swift Dzire)",
      subtitle: "Personal & Fleet Vehicle",
      status: "ACTIVE",
      allowMessages: true,
    },
  });

  await prisma.qRCode.upsert({
    where: { token: "WA-HOM-DEMO02" },
    update: {},
    create: {
      userId: owner.id,
      token: "WA-HOM-DEMO02",
      category: "HOME",
      displayName: "Kankarbagh Residence Gate",
      subtitle: "Main Entry Gate",
      status: "ACTIVE",
      allowMessages: true,
    },
  });

  await prisma.qRCode.upsert({
    where: { token: "WA-SHP-DEMO03" },
    update: {},
    create: {
      userId: owner.id,
      token: "WA-SHP-DEMO03",
      category: "SHOP",
      displayName: "Boring Road Office",
      subtitle: "Front Shutter & Reception",
      status: "ACTIVE",
      allowMessages: true,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
