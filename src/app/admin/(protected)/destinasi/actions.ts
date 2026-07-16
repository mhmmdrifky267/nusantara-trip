"use server";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createDestination(formData: FormData) {
  const name = formData.get("name") as string;
  const provinceId = formData.get("provinceId") as string;
  const city = formData.get("city") as string;
  const description = formData.get("description") as string;
  const longDescription = formData.get("longDescription") as string;

  const dest = await prisma.destination.create({
    data: {
      name,
      slug: slugify(name),
      provinceId: provinceId || null,
      city: city || null,
      description: description || null,
      longDescription: longDescription || null,
    },
  });

  revalidatePath("/admin/destinasi");
  revalidatePath("/destinasi");
  redirect(`/admin/destinasi/${dest.id}/edit`);
}

export async function updateDestination(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const provinceId = formData.get("provinceId") as string;
  const city = formData.get("city") as string;
  const description = formData.get("description") as string;
  const longDescription = formData.get("longDescription") as string;

  await prisma.destination.update({
    where: { id },
    data: {
      name,
      provinceId: provinceId || null,
      city: city || null,
      description: description || null,
      longDescription: longDescription || null,
    },
  });

  revalidatePath("/admin/destinasi");
  revalidatePath("/destinasi");
  redirect("/admin/destinasi");
}

export async function deleteDestination(id: string) {
  await prisma.destination.delete({ where: { id } });
  revalidatePath("/admin/destinasi");
  revalidatePath("/destinasi");
}

// ==== GALERI ====
export async function addDestinationImage(destinationId: string, imageUrl: string) {
  const count = await prisma.destinationImage.count({ where: { destinationId } });

  await prisma.destinationImage.create({
    data: { destinationId, imageUrl, sortOrder: count },
  });

  revalidatePath(`/admin/destinasi/${destinationId}/edit`);
  revalidatePath(`/destinasi`);
}

export async function deleteDestinationImage(id: string, destinationId: string) {
  await prisma.destinationImage.delete({ where: { id } });
  revalidatePath(`/admin/destinasi/${destinationId}/edit`);
  revalidatePath(`/destinasi`);
}

export async function setHeroImage(destinationId: string, imageUrl: string) {
  await prisma.destination.update({
    where: { id: destinationId },
    data: { heroImageUrl: imageUrl },
  });
  revalidatePath(`/admin/destinasi/${destinationId}/edit`);
  revalidatePath(`/destinasi/${destinationId}`);
}