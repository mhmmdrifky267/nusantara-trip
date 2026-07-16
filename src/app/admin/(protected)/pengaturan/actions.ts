"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const KEYS = ["whatsapp", "email", "instagram", "address"] as const;

export async function updateCompanySettings(formData: FormData) {
  for (const key of KEYS) {
    const value = (formData.get(key) as string) ?? "";
    await prisma.companySetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  // Semua halaman yang pakai data ini perlu di-refresh cache-nya
  revalidatePath("/", "layout");
}