"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateInquiryStatus(id: string, formData: FormData) {
  const status = formData.get("status") as
    | "NEW"
    | "CONTACTED"
    | "CONFIRMED"
    | "CLOSED";

  await prisma.inquiry.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/admin/inquiry");
}