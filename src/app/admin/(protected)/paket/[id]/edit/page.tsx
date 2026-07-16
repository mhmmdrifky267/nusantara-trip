import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import PackageForm from "@/components/admin/PackageForm";
import PriceTierManager from "@/components/admin/PriceTierManager";
import ItineraryManager from "@/components/admin/ItineraryManager";
import FacilityManager from "@/components/admin/FacilityManager";
import { updateTourPackage } from "../../actions";
import ImageUploader from "@/components/admin/ImageUploader";

export default async function EditPaketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [pkg, categories, destinations] = await Promise.all([
    prisma.tourPackage.findUnique({
      where: { id },
      include: {
        destinations: true,
        priceTiers: { orderBy: { minPax: "asc" } },
        itineraries: true,
        facilities: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.destination.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!pkg) notFound();

  const updateWithId = updateTourPackage.bind(null, id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-6">Edit Paket: {pkg.name}</h1>
        <PackageForm
          categories={categories}
          destinations={destinations}
          initialData={pkg}
          action={updateWithId}
          submitLabel="Simpan Perubahan"
        />
      </div>

      <PriceTierManager packageId={pkg.id} tiers={pkg.priceTiers} />
      <ItineraryManager packageId={pkg.id} itineraries={pkg.itineraries} />
      <FacilityManager packageId={pkg.id} facilities={pkg.facilities} />
      <ImageUploader packageId={pkg.id} images={pkg.images} />
    </div>
  );
}