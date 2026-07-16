import { addFacility, deleteFacility } from "@/app/admin/(protected)/paket/[id]/actions";
import type { PackageFacility } from "@/generated/prisma/client";

export default function FacilityManager({
  packageId,
  facilities,
}: {
  packageId: string;
  facilities: PackageFacility[];
}) {
  const addAction = addFacility.bind(null, packageId);
  const includes = facilities.filter((f) => f.type === "INCLUDE");
  const excludes = facilities.filter((f) => f.type === "EXCLUDE");

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Termasuk / Tidak Termasuk</h3>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <h4 className="text-sm font-medium text-green-700 mb-1">Termasuk</h4>
          <ul className="space-y-1">
            {includes.map((f) => (
              <li key={f.id} className="text-sm flex justify-between border-b pb-1">
                {f.item}
                <form action={async () => { "use server"; await deleteFacility(f.id, packageId); }}>
                  <button type="submit" className="text-red-600 text-xs underline">Hapus</button>
                </form>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-red-700 mb-1">Tidak Termasuk</h4>
          <ul className="space-y-1">
            {excludes.map((f) => (
              <li key={f.id} className="text-sm flex justify-between border-b pb-1">
                {f.item}
                <form action={async () => { "use server"; await deleteFacility(f.id, packageId); }}>
                  <button type="submit" className="text-red-600 text-xs underline">Hapus</button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <form action={addAction} className="flex gap-2 items-end">
        <div>
          <label className="text-xs text-gray-500">Tipe</label>
          <select name="type" className="border rounded px-2 py-1 text-sm block">
            <option value="INCLUDE">Termasuk</option>
            <option value="EXCLUDE">Tidak Termasuk</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500">Item</label>
          <input name="item" required className="border rounded px-2 py-1 text-sm w-full block" />
        </div>
        <button type="submit" className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded">
          + Tambah
        </button>
      </form>
    </div>
  );
}