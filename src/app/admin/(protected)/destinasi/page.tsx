import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteDestination } from "./actions";

export default async function AdminDestinasiListPage() {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { packages: true } },
      province: true,
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Destinasi</h1>
        <Link href="/admin/destinasi/baru" className="bg-blue-600 text-white text-sm px-4 py-2 rounded">
          + Tambah Destinasi
        </Link>
      </div>

      <table className="w-full text-sm bg-white border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="p-3">Nama</th>
            <th className="p-3">Provinsi</th>
            <th className="p-3">Jumlah Paket</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {destinations.map((d) => (
            <tr key={d.id} className="border-t">
              <td className="p-3">{d.name}</td>
              <td className="p-3">{d.province?.name ?? "-"}</td>
              <td className="p-3">{d._count.packages}</td>
              <td className="p-3 flex gap-2">
                <Link href={`/admin/destinasi/${d.id}/edit`} className="text-blue-600 underline">
                  Edit
                </Link>
                <form action={async () => { "use server"; await deleteDestination(d.id); }}>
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