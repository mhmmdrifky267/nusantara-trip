"use server";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTourPackage(formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const durationDays = Number(formData.get("durationDays"));
  const durationNights = Number(formData.get("durationNights"));
  const shortDescription = formData.get("shortDescription") as string;
  const isFeatured = formData.get("isFeatured") === "on";
  const isActive = formData.get("isActive") === "on";
  const destinationIds = formData.getAll("destinationIds") as string[];

  const pkg = await prisma.tourPackage.create({
    data: {
      name,
      slug: slugify(name),
      categoryId,
      durationDays,
      durationNights,
      shortDescription,
      isFeatured,
      isActive,
      destinations: {
        create: destinationIds.map((id) => ({ destinationId: id })),
      },
    },
  });

  revalidatePath("/admin/paket");
  revalidatePath("/paket");
  redirect(`/admin/paket/${pkg.id}/edit`);
}

export async function updateTourPackage(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const categoryId = formData.get("categoryId") as string;
  const durationDays = Number(formData.get("durationDays"));
  const durationNights = Number(formData.get("durationNights"));
  const shortDescription = formData.get("shortDescription") as string;
  const isFeatured = formData.get("isFeatured") === "on";
  const isActive = formData.get("isActive") === "on";
  const destinationIds = formData.getAll("destinationIds") as string[];

  await prisma.tourPackage.update({
    where: { id },
    data: {
      name,
      categoryId,
      durationDays,
      durationNights,
      shortDescription,
      isFeatured,
      isActive,
      destinations: {
        deleteMany: {},
        create: destinationIds.map((destId) => ({ destinationId: destId })),
      },
    },
  });

  revalidatePath("/admin/paket");
  revalidatePath(`/paket/${slugify(name)}`);
  redirect("/admin/paket");
}

export async function deleteTourPackage(id: string) {
  await prisma.tourPackage.delete({ where: { id } });
  revalidatePath("/admin/paket");
  revalidatePath("/paket");
}