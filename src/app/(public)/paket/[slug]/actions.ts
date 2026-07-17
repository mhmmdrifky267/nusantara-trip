"use server";

import { prisma } from "@/lib/prisma";

export async function submitInquiry(formData: FormData) {
  const packageId = formData.get("packageId") as string;
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const tourDate = formData.get("tourDate") as string;
  const paxCount = formData.get("paxCount") as string;
  const message = formData.get("message") as string;

  if (!name || !email) {
    return { success: false, error: "Nama dan email wajib diisi." };
  }

  await prisma.inquiry.create({
    data: {
      packageId: packageId || null,
      name,
      email,
      phone: phone || null,
      tourDate: tourDate ? new Date(tourDate) : null,
      paxCount: paxCount ? Number(paxCount) : null,
      message: message || null,
    },
  });

  return { success: true };
}