import { prisma } from "@/lib/prisma";

export async function getCompanySettings() {
  const rows = await prisma.companySetting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<string, string>;
}