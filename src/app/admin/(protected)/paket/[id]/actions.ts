"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// ==== HARGA PER PAX ====
export async function addPriceTier(packageId: string, formData: FormData) {
  const minPax = Number(formData.get("minPax"));
  const maxPaxRaw = formData.get("maxPax") as string;
  const pricePerPax = Number(formData.get("pricePerPax"));

  await prisma.packagePriceTier.create({
    data: {
      packageId,
      minPax,
      maxPax: maxPaxRaw ? Number(maxPaxRaw) : null,
      pricePerPax,
    },
  });

  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

export async function deletePriceTier(id: string, packageId: string) {
  await prisma.packagePriceTier.delete({ where: { id } });
  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

// ==== ITINERARY ====
export async function addItinerary(packageId: string, formData: FormData) {
  const dayNumber = Number(formData.get("dayNumber"));
  const timeLabel = formData.get("timeLabel") as string;
  const activity = formData.get("activity") as string;

  await prisma.packageItinerary.create({
    data: {
      packageId,
      dayNumber,
      timeLabel: timeLabel || null,
      activity,
      sortOrder: 0,
    },
  });

  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

export async function deleteItinerary(id: string, packageId: string) {
  await prisma.packageItinerary.delete({ where: { id } });
  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

// ==== FACILITIES (INCLUDE/EXCLUDE) ====
export async function addFacility(packageId: string, formData: FormData) {
  const type = formData.get("type") as "INCLUDE" | "EXCLUDE";
  const item = formData.get("item") as string;

  await prisma.packageFacility.create({
    data: { packageId, type, item, sortOrder: 0 },
  });

  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

export async function deleteFacility(id: string, packageId: string) {
  await prisma.packageFacility.delete({ where: { id } });
  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

// ==== IMAGES ====
export async function addPackageImage(packageId: string, imageUrl: string) {
  const count = await prisma.packageImage.count({ where: { packageId } });

  await prisma.packageImage.create({
    data: { packageId, imageUrl, sortOrder: count },
  });

  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}

export async function deletePackageImage(id: string, packageId: string) {
  await prisma.packageImage.delete({ where: { id } });
  revalidatePath(`/admin/paket/${packageId}/edit`);
  revalidatePath(`/paket`);
}