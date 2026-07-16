"use server";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function resolveCategoryId(categoryId: string, newCategoryName: string) {
  if (newCategoryName && newCategoryName.trim()) {
    const category = await prisma.vehicleCategory.create({
      data: {
        name: newCategoryName.trim(),
        slug: slugify(newCategoryName.trim()),
      },
    });
    return category.id;
  }
  return categoryId;
}

export async function createVehicle(formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const newCategoryName = formData.get("newCategoryName") as string;
  const capacity = Number(formData.get("capacity"));
  const pricePerDay = Number(formData.get("pricePerDay"));
  const withDriver = formData.get("withDriver") === "on";
  const description = formData.get("description") as string;
  const isActive = formData.get("isActive") === "on";

  const finalCategoryId = await resolveCategoryId(categoryId, newCategoryName);

  const vehicle = await prisma.vehicle.create({
    data: {
      name,
      slug: slugify(name),
      categoryId: finalCategoryId,
      capacity,
      pricePerDay,
      withDriver,
      description: description || null,
      isActive,
    },
  });

  revalidatePath("/admin/sewa-mobil");
  revalidatePath("/sewa-mobil");
  redirect(`/admin/sewa-mobil/${vehicle.id}/edit`);
}

export async function updateVehicle(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const newCategoryName = formData.get("newCategoryName") as string;
  const capacity = Number(formData.get("capacity"));
  const pricePerDay = Number(formData.get("pricePerDay"));
  const withDriver = formData.get("withDriver") === "on";
  const description = formData.get("description") as string;
  const isActive = formData.get("isActive") === "on";

  const finalCategoryId = await resolveCategoryId(categoryId, newCategoryName);

  await prisma.vehicle.update({
    where: { id },
    data: {
      name,
      categoryId: finalCategoryId,
      capacity,
      pricePerDay,
      withDriver,
      description: description || null,
      isActive,
    },
  });

  revalidatePath("/admin/sewa-mobil");
  revalidatePath("/sewa-mobil");
  redirect("/admin/sewa-mobil");
}

export async function deleteVehicle(id: string) {
  await prisma.vehicle.delete({ where: { id } });
  revalidatePath("/admin/sewa-mobil");
  revalidatePath("/sewa-mobil");
}

// ==== FOTO ====
export async function addVehicleImage(vehicleId: string, imageUrl: string) {
  const count = await prisma.vehicleImage.count({ where: { vehicleId } });

  await prisma.vehicleImage.create({
    data: { vehicleId, imageUrl, sortOrder: count },
  });

  revalidatePath(`/admin/sewa-mobil/${vehicleId}/edit`);
  revalidatePath(`/sewa-mobil`);
}

export async function deleteVehicleImage(id: string, vehicleId: string) {
  await prisma.vehicleImage.delete({ where: { id } });
  revalidatePath(`/admin/sewa-mobil/${vehicleId}/edit`);
  revalidatePath(`/sewa-mobil`);
}