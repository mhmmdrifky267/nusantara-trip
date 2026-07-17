import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function DestinasiListPage() {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { packages: true } },
      province: true,
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
  });

  // Kelompokkan per provinsi untuk tampilan yang lebih terorganisir (skala nasional)
  const grouped = destinations.reduce<Record<string, typeof destinations>>((acc, dest) => {
    const key = dest.province?.name ?? "Lainnya";
    acc[key] = acc[key] ? [...acc[key], dest] : [dest];
    return acc;
  }, {});

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Destinasi Wisata</h1>
      <p className="text-gray-500 mb-8">Jelajahi destinasi terbaik di seluruh Indonesia</p>

      {Object.entries(grouped).map(([province, dests]) => (
        <section key={province} className="mb-10">
          <h2 className="text-lg font-semibold mb-4">{province}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {dests.map((dest) => {
              const coverImage = dest.heroImageUrl ?? dest.images[0]?.imageUrl;
              return (
                <Link
                  key={dest.id}
                  href={`/destinasi/${dest.slug}`}
                  className="border rounded-lg overflow-hidden hover:shadow-md transition"
                >
                  {coverImage ? (
                    <div className="relative aspect-video">
                      <Image src={coverImage} alt={dest.name} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                      Belum ada foto
                    </div>
                  )}
                  <div className="p-3">
                    <h3 className="font-medium">{dest.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {dest._count.packages} paket tersedia
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}