import { prisma } from "@/lib/prisma";
import DestinationForm from "@/components/admin/DestinationForm";
import { createDestination } from "../actions";

export default async function CreateDestinasiPage() {
  const provinces = await prisma.province.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Tambah Destinasi</h1>
      <DestinationForm provinces={provinces} action={createDestination} submitLabel="Buat Destinasi" />
    </div>
  );
}