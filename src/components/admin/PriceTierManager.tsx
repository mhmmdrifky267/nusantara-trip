import { addPriceTier, deletePriceTier } from "@/app/admin/(protected)/paket/[id]/actions";
import type { PackagePriceTier } from "@/generated/prisma/client";

export default function PriceTierManager({
  packageId,
  tiers,
}: {
  packageId: string;
  tiers: PackagePriceTier[];
}) {
  const addAction = addPriceTier.bind(null, packageId);

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Harga per Pax</h3>

      <table className="w-full text-sm mb-4">
        <thead>
          <tr className="text-left border-b">
            <th className="py-1">Min Pax</th>
            <th className="py-1">Max Pax</th>
            <th className="py-1">Harga/Pax</th>
            <th className="py-1"></th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.id} className="border-b">
              <td className="py-1">{t.minPax}</td>
              <td className="py-1">{t.maxPax ?? "∞"}</td>
              <td className="py-1">Rp{Number(t.pricePerPax).toLocaleString("id-ID")}</td>
              <td className="py-1">
                <form action={async () => { "use server"; await deletePriceTier(t.id, packageId); }}>
                  <button type="submit" className="text-red-600 text-xs underline">Hapus</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form action={addAction} className="flex gap-2 items-end">
        <div>
          <label className="text-xs text-gray-500">Min Pax</label>
          <input type="number" name="minPax" required min={1} className="border rounded px-2 py-1 text-sm w-20 block" />
        </div>
        <div>
          <label className="text-xs text-gray-500">Max Pax (kosongkan jika tak terbatas)</label>
          <input type="number" name="maxPax" min={1} className="border rounded px-2 py-1 text-sm w-24 block" />
        </div>
        <div>
          <label className="text-xs text-gray-500">Harga/Pax</label>
          <input type="number" name="pricePerPax" required min={0} className="border rounded px-2 py-1 text-sm w-32 block" />
        </div>
        <button type="submit" className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded">
          + Tambah
        </button>
      </form>
    </div>
  );
}