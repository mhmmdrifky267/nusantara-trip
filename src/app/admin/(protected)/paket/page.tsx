import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteTourPackage } from "./actions";

export default async function AdminPaketListPage() {
  const packages = await prisma.tourPackage.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Paket Tour</h1>
        <Link href="/admin/paket/baru" className="bg-blue-600 text-white text-sm px-4 py-2 rounded">
          + Tambah Paket
        </Link>
      </div>

      <table className="w-full text-sm bg-white border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="p-3">Nama</th>
            <th className="p-3">Kategori</th>
            <th className="p-3">Durasi</th>
            <th className="p-3">Status</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {packages.map((pkg) => (
            <tr key={pkg.id} className="border-t">
              <td className="p-3">{pkg.name}</td>
              <td className="p-3">{pkg.category.name}</td>
              <td className="p-3">{pkg.durationDays}D{pkg.durationNights}N</td>
              <td className="p-3">
                {pkg.isActive ? (
                  <span className="text-green-600">Aktif</span>
                ) : (
                  <span className="text-gray-400">Nonaktif</span>
                )}
                {pkg.isFeatured && <span className="text-yellow-500 ml-2">★ Featured</span>}
              </td>
              <td className="p-3 flex gap-2">
                <Link href={`/admin/paket/${pkg.id}/edit`} className="text-blue-600 underline">
                  Edit
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await deleteTourPackage(pkg.id);
                  }}
                >
                  <button type="submit" className="text-red-600 underline">
                    Hapus
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}