import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import VehicleForm from "@/components/admin/VehicleForm";
import VehicleImageUploader from "@/components/admin/VehicleImageUploader";
import { updateVehicle, deleteVehicleImage } from "../../actions";

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [vehicle, categories] = await Promise.all([
    prisma.vehicle.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.vehicleCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!vehicle) notFound();

  const updateWithId = updateVehicle.bind(null, id);
  const deleteImageWithId = async (imageId: string) => {
    "use server";
    await deleteVehicleImage(imageId, id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-6">Edit Kendaraan: {vehicle.name}</h1>
        <VehicleForm
          categories={categories}
          initialData={vehicle}
          action={updateWithId}
          submitLabel="Simpan Perubahan"
        />
      </div>

      <VehicleImageUploader
        vehicleId={vehicle.id}
        images={vehicle.images}
        deleteImageAction={deleteImageWithId}
      />
    </div>
  );
}