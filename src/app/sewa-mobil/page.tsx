import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function SewaMobilListPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;

  const [categories, vehicles] = await Promise.all([
    prisma.vehicleCategory.findMany({ orderBy: { name: "asc" } }),
    prisma.vehicle.findMany({
      where: {
        isActive: true,
        ...(kategori ? { category: { slug: kategori } } : {}),
      },
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Sewa Mobil</h1>
      <p className="text-gray-500 mb-6">
        Rental kendaraan nyaman dengan sopir berpengalaman
      </p>

      {/* Filter kategori */}
      <form className="flex flex-wrap gap-3 mb-6" method="get">
        <select
          name="kategori"
          defaultValue={kategori ?? ""}
          className="border rounded px-3 py-2 text-sm"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2 text-sm">
          Filter
        </button>
        {kategori && (
          <Link href="/sewa-mobil" className="text-sm text-gray-500 self-center underline">
            Reset
          </Link>
        )}
      </form>

      {vehicles.length === 0 ? (
        <p className="text-gray-500">Tidak ada kendaraan yang cocok dengan filter ini.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vehicles.map((v) => (
            <Link
              key={v.id}
              href={`/sewa-mobil/${v.slug}`}
              className="border rounded-lg overflow-hidden hover:shadow-md transition"
            >
              {v.images[0] ? (
                <div className="relative aspect-video">
                  <Image src={v.images[0].imageUrl} alt={v.name} fill className="object-cover" />
                </div>
              ) : (
                <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                  Belum ada foto
                </div>
              )}
              <div className="p-3">
                <h3 className="font-medium">{v.name}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {v.category.name} · {v.capacity} orang
                </p>
                <p className="text-sm font-semibold mt-2">
                  Rp{Number(v.pricePerDay).toLocaleString("id-ID")}/hari
                </p>
                <p className="text-xs text-gray-400">
                  {v.withDriver ? "Dengan sopir" : "Lepas kunci"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}