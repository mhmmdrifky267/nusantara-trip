import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import VehicleInquiryForm from "@/components/VehicleInquiryForm";
import { buildVehicleWhatsAppLink } from "@/lib/whatsapp";

export default async function SewaMobilDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const vehicle = await prisma.vehicle.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!vehicle) notFound();

  return (
    <main className="max-w-3xl mx-auto p-6">
      {vehicle.images.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-6">
          {vehicle.images.map((img) => (
            <div key={img.id} className="relative aspect-video">
              <Image src={img.imageUrl} alt={vehicle.name} fill className="object-cover rounded-lg" />
            </div>
          ))}
        </div>
      )}

      <h1 className="text-2xl font-bold">{vehicle.name}</h1>
      <p className="text-gray-500 mt-1">
        {vehicle.category.name} · {vehicle.capacity} orang · {vehicle.withDriver ? "Dengan sopir" : "Lepas kunci"}
      </p>
      <p className="text-xl font-semibold mt-3">
        Rp{Number(vehicle.pricePerDay).toLocaleString("id-ID")}/hari
      </p>

      {vehicle.description && <p className="mt-4 text-gray-700">{vehicle.description}</p>}

      <section className="mt-8">
        
          <a href={await buildVehicleWhatsAppLink(vehicle.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-green-600 hover:bg-green-700 transition text-white rounded-lg px-4 py-3 font-medium"
        >
          Chat via WhatsApp
        </a>
      </section>

      <section className="mt-6 mb-16">
        <h2 className="font-semibold mb-3">Atau Kirim Permintaan</h2>
        <VehicleInquiryForm vehicleId={vehicle.id} vehicleName={vehicle.name} />
      </section>
    </main>
  );
}