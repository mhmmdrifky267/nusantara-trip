import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default async function DestinasiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destination = await prisma.destination.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      packages: {
        include: {
          package: {
            include: { category: true },
          },
        },
      },
    },
  });

  if (!destination) notFound();

  return (
    <main className="max-w-3xl mx-auto p-6">
      {destination.heroImageUrl && (
        <div className="relative aspect-21/9 rounded-lg overflow-hidden mb-6">
          <Image src={destination.heroImageUrl} alt={destination.name} fill className="object-cover" />
        </div>
      )}

      <h1 className="text-2xl font-bold">{destination.name}</h1>
      {destination.province && (
        <p className="text-sm text-gray-500 mt-1">{destination.province}</p>
      )}

      <p className="mt-4 text-gray-700">
        {destination.longDescription ?? destination.description}
      </p>

      {destination.images.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mt-6">
          {destination.images.map((img) => (
            <div key={img.id} className="relative aspect-video">
              <Image src={img.imageUrl} alt={destination.name} fill className="object-cover rounded-lg" />
            </div>
          ))}
        </div>
      )}

      <section className="mt-8">
        <h2 className="font-semibold text-lg mb-3">
          Paket Tour ke {destination.name}
        </h2>
        {destination.packages.length === 0 ? (
          <p className="text-gray-500 text-sm">Belum ada paket untuk destinasi ini.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {destination.packages.map(({ package: pkg }) => (
              <Link
                key={pkg.id}
                href={`/paket/${pkg.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition"
              >
                <h3 className="font-semibold">{pkg.name}</h3>
                <p className="text-sm text-gray-500">
                  {pkg.durationDays}D{pkg.durationNights}N · {pkg.category.name}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}