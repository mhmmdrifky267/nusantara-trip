import { prisma } from "@/lib/prisma";
import { updateInquiryStatus } from "./actions";

const TYPE_LABELS: Record<string, string> = {
  TOUR_PACKAGE: "Paket Tour",
  VEHICLE_RENTAL: "Sewa Mobil",
  GENERAL: "Umum",
};

const STATUS_OPTIONS = ["NEW", "CONTACTED", "CONFIRMED", "CLOSED"] as const;

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  CONTACTED: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  CLOSED: "bg-gray-100 text-gray-500",
};

export default async function AdminInquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string }>;
}) {
  const { type, status } = await searchParams;

  const inquiries = await prisma.inquiry.findMany({
    where: {
      ...(type ? { type: type as "TOUR_PACKAGE" | "VEHICLE_RENTAL" | "GENERAL" } : {}),
      ...(status
        ? { status: status as "NEW" | "CONTACTED" | "CONFIRMED" | "CLOSED" }
        : {}),
    },
    include: { package: true, vehicle: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Semua Permintaan Masuk</h1>

      {/* Filter */}
      <form className="flex flex-wrap gap-3 mb-6" method="get">
        <select name="type" defaultValue={type ?? ""} className="border rounded px-3 py-2 text-sm">
          <option value="">Semua Jenis</option>
          <option value="TOUR_PACKAGE">Paket Tour</option>
          <option value="VEHICLE_RENTAL">Sewa Mobil</option>
          <option value="GENERAL">Umum</option>
        </select>
        <select name="status" defaultValue={status ?? ""} className="border rounded px-3 py-2 text-sm">
          <option value="">Semua Status</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit" className="bg-blue-600 text-white text-sm px-4 py-2 rounded">
          Filter
        </button>
      </form>

      {/* List */}
      {inquiries.length === 0 ? (
        <p className="text-gray-500">Tidak ada permintaan yang cocok dengan filter ini.</p>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => {
            const updateStatusWithId = updateInquiryStatus.bind(null, inq.id);
            const relatedName = inq.package?.name ?? inq.vehicle?.name ?? "-";

            return (
              <div key={inq.id} className="bg-white border rounded-lg p-4">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{inq.name}</span>
                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                        {TYPE_LABELS[inq.type]}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded ${STATUS_COLORS[inq.status]}`}>
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{relatedName}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {inq.email} {inq.phone && `· ${inq.phone}`}
                    </p>
                    {inq.tourDate && (
                      <p className="text-xs text-gray-400 mt-1">
                        Tanggal:{" "}
                        {new Intl.DateTimeFormat("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }).format(inq.tourDate)}
                        {inq.paxCount && ` · ${inq.paxCount} pax`}
                      </p>
                    )}
                    {inq.message && (
                      <p className="text-sm mt-2 text-gray-700">{inq.message}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">
                      Masuk:{" "}
                      {new Intl.DateTimeFormat("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(inq.createdAt)}
                    </p>
                  </div>

                  <form action={updateStatusWithId} className="flex items-center gap-2 shrink-0">
                    <select
                      name="status"
                      defaultValue={inq.status}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded"
                    >
                      Update
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}