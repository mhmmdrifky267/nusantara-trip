import type { Vehicle, VehicleCategory } from "@/generated/prisma/client";

export default function VehicleForm({
  categories,
  initialData,
  action,
  submitLabel,
}: {
  categories: VehicleCategory[];
  initialData?: Vehicle;
  action: (formData: FormData) => void;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4 bg-white p-6 rounded-lg border max-w-xl">
      <div>
        <label className="text-sm font-medium">Nama Kendaraan</label>
        <input
          name="name"
          required
          defaultValue={initialData?.name}
          placeholder="Toyota Innova Reborn"
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">Kategori</label>
          <select
            name="categoryId"
            defaultValue={initialData?.categoryId ?? ""}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          >
            <option value="">Pilih Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Atau Kategori Baru</label>
          <input
            name="newCategoryName"
            placeholder="misal: Elf"
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">Kapasitas (orang)</label>
          <input
            type="number"
            name="capacity"
            required
            min={1}
            defaultValue={initialData?.capacity}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Harga per Hari (Rp)</label>
          <input
            type="number"
            name="pricePerDay"
            required
            min={0}
            defaultValue={initialData?.pricePerDay ? Number(initialData.pricePerDay) : undefined}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Deskripsi</label>
        <textarea
          name="description"
          rows={3}
          defaultValue={initialData?.description ?? ""}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="withDriver" defaultChecked={initialData?.withDriver ?? true} />
          Dengan Sopir
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isActive" defaultChecked={initialData?.isActive ?? true} />
          Aktif
        </label>
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
        {submitLabel}
      </button>
    </form>
  );
}