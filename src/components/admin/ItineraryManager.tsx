import { addItinerary, deleteItinerary } from "@/app/admin/(protected)/paket/[id]/actions";
import type { PackageItinerary } from "@/generated/prisma/client";

export default function ItineraryManager({
  packageId,
  itineraries,
}: {
  packageId: string;
  itineraries: PackageItinerary[];
}) {
  const addAction = addItinerary.bind(null, packageId);
  const sorted = [...itineraries].sort((a, b) => a.dayNumber - b.dayNumber);

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Itinerary</h3>

      <ul className="space-y-2 mb-4">
        {sorted.map((item) => (
          <li key={item.id} className="flex items-start justify-between text-sm border-b pb-2">
            <div>
              <span className="font-medium">Hari {item.dayNumber}</span>
              {item.timeLabel && <span className="text-gray-500"> · {item.timeLabel}</span>}
              <p>{item.activity}</p>
            </div>
            <form action={async () => { "use server"; await deleteItinerary(item.id, packageId); }}>
              <button type="submit" className="text-red-600 text-xs underline shrink-0 ml-2">Hapus</button>
            </form>
          </li>
        ))}
      </ul>

      <form action={addAction} className="flex gap-2 items-end flex-wrap">
        <div>
          <label className="text-xs text-gray-500">Hari ke-</label>
          <input type="number" name="dayNumber" required min={1} className="border rounded px-2 py-1 text-sm w-16 block" />
        </div>
        <div>
          <label className="text-xs text-gray-500">Jam (opsional)</label>
          <input name="timeLabel" placeholder="08.00" className="border rounded px-2 py-1 text-sm w-24 block" />
        </div>
        <div className="flex-1 min-w-40">
          <label className="text-xs text-gray-500">Aktivitas</label>
          <input name="activity" required className="border rounded px-2 py-1 text-sm w-full block" />
        </div>
        <button type="submit" className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded">
          + Tambah
        </button>
      </form>
    </div>
  );
}