import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteVehicle } from "./actions";

export default async function AdminSewaMobilListPage() {
  const vehicles = await prisma.vehicle.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Sewa Mobil</h1>
        <Link href="/admin/sewa-mobil/baru" className="bg-blue-600 text-white text-sm px-4 py-2 rounded">
          + Tambah Kendaraan
        </Link>
      </div>

      <table className="w-full text-sm bg-white border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="p-3">Nama</th>
            <th className="p-3">Kategori</th>
            <th className="p-3">Kapasitas</th>
            <th className="p-3">Harga/Hari</th>
            <th className="p-3">Status</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v.id} className="border-t">
              <td className="p-3">{v.name}</td>
              <td className="p-3">{v.category.name}</td>
              <td className="p-3">{v.capacity} orang</td>
              <td className="p-3">Rp{Number(v.pricePerDay).toLocaleString("id-ID")}</td>
              <td className="p-3">
                {v.isActive ? (
                  <span className="text-green-600">Aktif</span>
                ) : (
                  <span className="text-gray-400">Nonaktif</span>
                )}
              </td>
              <td className="p-3 flex gap-2">
                <Link href={`/admin/sewa-mobil/${v.id}/edit`} className="text-blue-600 underline">
                  Edit
                </Link>
                <form action={async () => { "use server"; await deleteVehicle(v.id); }}>
                  <button type="submit" className="text-red-600 underline">Hapus</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}