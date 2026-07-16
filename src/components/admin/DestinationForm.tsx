import type { Destination, Province } from "@/generated/prisma/client";
import RegionSelect from "./RegionSelect";

export default function DestinationForm({
  provinces,
  initialData,
  action,
  submitLabel,
}: {
  provinces: Province[];
  initialData?: Destination;
  action: (formData: FormData) => void;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4 bg-white p-6 rounded-lg border max-w-xl">
      <div>
        <label className="text-sm font-medium">Nama Destinasi</label>
        <input
          name="name"
          required
          defaultValue={initialData?.name}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <RegionSelect
        provinces={provinces}
        defaultProvinceId={initialData?.provinceId}
        defaultCity={initialData?.city}
      />

      <div>
        <label className="text-sm font-medium">Deskripsi Singkat</label>
        <textarea
          name="description"
          rows={2}
          defaultValue={initialData?.description ?? ""}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Deskripsi Lengkap</label>
        <textarea
          name="longDescription"
          rows={5}
          defaultValue={initialData?.longDescription ?? ""}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
        {submitLabel}
      </button>
    </form>
  );
}