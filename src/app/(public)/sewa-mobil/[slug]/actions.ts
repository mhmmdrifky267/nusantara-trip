"use server";

import { prisma } from "@/lib/prisma";

export async function submitVehicleInquiry(formData: FormData) {
  const vehicleId = formData.get("vehicleId") as string;
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const tourDate = formData.get("tourDate") as string;
  const message = formData.get("message") as string;

  if (!name || !email) {
    return { success: false, error: "Nama dan email wajib diisi." };
  }

  await prisma.inquiry.create({
    data: {
      type: "VEHICLE_RENTAL",
      vehicleId: vehicleId || null,
      name,
      email,
      phone: phone || null,
      tourDate: tourDate ? new Date(tourDate) : null,
      message: message || null,
    },
  });

  return { success: true };
}