import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PackageCard from "@/components/PackageCard";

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
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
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
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </main>
  );
}