import type { Category, Destination, TourPackage, PackageDestination } from "@/generated/prisma/client";

type PackageWithRelations = TourPackage & {
  destinations: PackageDestination[];
};

export default function PackageForm({
  categories,
  destinations,
  initialData,
  action,
  submitLabel,
}: {
  categories: Category[];
  destinations: Destination[];
  initialData?: PackageWithRelations;
  action: (formData: FormData) => void;
  submitLabel: string;
}) {
  const selectedDestIds = initialData?.destinations.map((d) => d.destinationId) ?? [];

  return (
    <form action={action} className="space-y-4 bg-white p-6 rounded-lg border max-w-xl">
      <div>
        <label className="text-sm font-medium">Nama Paket</label>
        <input
          name="name"
          required
          defaultValue={initialData?.name}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Kategori</label>
        <select
          name="categoryId"
          required
          defaultValue={initialData?.categoryId}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">Durasi (Hari)</label>
          <input
            type="number"
            name="durationDays"
            required
            min={1}
            defaultValue={initialData?.durationDays}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Durasi (Malam)</label>
          <input
            type="number"
            name="durationNights"
            required
            min={0}
            defaultValue={initialData?.durationNights}
            className="w-full border rounded px-3 py-2 text-sm mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Destinasi (bisa pilih lebih dari 1)</label>
        <div className="grid grid-cols-2 gap-1 mt-1 max-h-40 overflow-y-auto border rounded p-2">
          {destinations.map((d) => (
            <label key={d.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="destinationIds"
                value={d.id}
                defaultChecked={selectedDestIds.includes(d.id)}
              />
              {d.name}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Deskripsi Singkat</label>
        <textarea
          name="shortDescription"
          rows={3}
          defaultValue={initialData?.shortDescription ?? ""}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" defaultChecked={initialData?.isFeatured} />
          Featured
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