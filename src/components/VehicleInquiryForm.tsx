"use client";

import { useState, useTransition } from "react";
import { submitVehicleInquiry } from "@/app/(public)/sewa-mobil/[slug]/actions";

export default function VehicleInquiryForm({
  vehicleId,
  vehicleName,
}: {
  vehicleId: string;
  vehicleName: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success: boolean; error?: string } | null>(null);

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await submitVehicleInquiry(formData);
      setResult(res);
    });
  }

  if (result?.success) {
    return (
      <div className="border rounded-lg p-4 bg-green-50 text-green-800 text-sm">
        Terima kasih! Permintaan sewa <strong>{vehicleName}</strong> sudah kami terima.
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-3 border rounded-lg p-4">
      <input type="hidden" name="vehicleId" value={vehicleId} />
      <div>
        <label className="text-sm font-medium">Nama</label>
        <input name="name" required className="w-full border rounded px-3 py-2 text-sm mt-1" />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input type="email" name="email" required className="w-full border rounded px-3 py-2 text-sm mt-1" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">No. HP</label>
          <input name="phone" className="w-full border rounded px-3 py-2 text-sm mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Tanggal Sewa</label>
          <input type="date" name="tourDate" className="w-full border rounded px-3 py-2 text-sm mt-1" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Pesan</label>
        <textarea name="message" rows={3} className="w-full border rounded px-3 py-2 text-sm mt-1" />
      </div>
      {result?.error && <p className="text-sm text-red-600">{result.error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded px-4 py-2 text-sm font-medium"
      >
        {isPending ? "Mengirim..." : "Kirim Permintaan"}
      </button>
    </form>
  );
}