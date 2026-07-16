import { prisma } from "@/lib/prisma";
import VehicleForm from "@/components/admin/VehicleForm";
import { createVehicle } from "../actions";

export default async function CreateVehiclePage() {
  const categories = await prisma.vehicleCategory.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Tambah Kendaraan</h1>
      <VehicleForm categories={categories} action={createVehicle} submitLabel="Buat Kendaraan" />
    </div>
  );
}