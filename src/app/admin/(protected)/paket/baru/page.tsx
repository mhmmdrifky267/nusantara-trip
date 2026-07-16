import { prisma } from "@/lib/prisma";
import PackageForm from "@/components/admin/PackageForm";
import { createTourPackage } from "../actions";

export default async function CreatePaketPage() {
  const [categories, destinations] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.destination.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Tambah Paket Tour</h1>
      <PackageForm
        categories={categories}
        destinations={destinations}
        action={createTourPackage}
        submitLabel="Buat Paket"
      />
    </div>
  );
}