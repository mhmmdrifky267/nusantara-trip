import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function PaketListPage({
  searchParams,
}: {
  searchParams: Promise<{ destinasi?: string; durasi?: string }>;
}) {
  const { destinasi, durasi } = await searchParams;

  const allDestinations = await prisma.destination.findMany({
    orderBy: { name: "asc" },
  });

  const packages = await prisma.tourPackage.findMany({
    where: {
      isActive: true,
      ...(destinasi
        ? { destinations: { some: { destination: { slug: destinasi } } } }
        : {}),
      ...(durasi ? { durationDays: Number(durasi) } : {}),
    },
    include: {
      category: true,
      destinations: { include: { destination: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Paket Tour</h1>

      {/* Filter form */}
      <form className="flex flex-wrap gap-3 mb-6" method="get">
        <select
          name="destinasi"
          defaultValue={destinasi ?? ""}
          className="border rounded px-3 py-2 text-sm"
        >
          <option value="">Semua Destinasi</option>
          {allDestinations.map((d) => (
            <option key={d.id} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          name="durasi"
          defaultValue={durasi ?? ""}
          className="border rounded px-3 py-2 text-sm"
        >
          <option value="">Semua Durasi</option>
          <option value="1">1 Hari</option>
          <option value="2">2 Hari</option>
          <option value="3">3 Hari</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-2 text-sm"
        >
          Filter
        </button>

        {(destinasi || durasi) && (
          <Link
            href="/paket"
            className="text-sm text-gray-500 self-center underline"
          >
            Reset
          </Link>
        )}
      </form>

      {/* Hasil */}
      {packages.length === 0 ? (
        <p className="text-gray-500">Tidak ada paket yang cocok dengan filter ini.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <Link
              key={pkg.id}
              href={`/paket/${pkg.slug}`}
              className="border rounded-lg p-4 hover:shadow-md transition"
            >
              <h2 className="font-semibold text-lg">{pkg.name}</h2>
              <p className="text-sm text-gray-500">
                {pkg.durationDays}D{pkg.durationNights}N · {pkg.category.name}
              </p>
              <p className="text-sm mt-2">{pkg.shortDescription}</p>
              <p className="text-xs text-gray-400 mt-2">
                Destinasi: {pkg.destinations.map((d) => d.destination.name).join(", ")}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}