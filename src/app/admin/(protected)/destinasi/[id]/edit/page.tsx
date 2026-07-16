import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import DestinationForm from "@/components/admin/DestinationForm";
import DestinationGallery from "@/components/admin/DestinationGallery";
import { updateDestination, deleteDestinationImage, setHeroImage } from "../../actions";

export default async function EditDestinasiPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [destination, provinces] = await Promise.all([
    prisma.destination.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.province.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!destination) notFound();

  const updateWithId = updateDestination.bind(null, id);
  const deleteImageWithId = async (imageId: string) => {
    "use server";
    await deleteDestinationImage(imageId, id);
  };
  const setHeroWithId = async (imageUrl: string) => {
    "use server";
    await setHeroImage(id, imageUrl);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-6">Edit Destinasi: {destination.name}</h1>
        <DestinationForm
          provinces={provinces}
          initialData={destination}
          action={updateWithId}
          submitLabel="Simpan Perubahan"
        />
      </div>

      <DestinationGallery
        destinationId={destination.id}
        images={destination.images}
        heroImageUrl={destination.heroImageUrl}
        deleteImageAction={deleteImageWithId}
        setHeroAction={setHeroWithId}
      />
    </div>
  );
}