"use client";

import { useState, useEffect } from "react";
import type { Province } from "@/generated/prisma/client";

export default function RegionSelect({
  provinces,
  defaultProvinceId,
  defaultCity,
}: {
  provinces: Province[];
  defaultProvinceId?: string | null;
  defaultCity?: string | null;
}) {
  const [selectedProvinceId, setSelectedProvinceId] = useState(defaultProvinceId ?? "");
  const [regencies, setRegencies] = useState<{ code: string; name: string }[]>([]);
  const [isLoadingRegencies, setIsLoadingRegencies] = useState(false);

  const selectedProvince = provinces.find((p) => p.id === selectedProvinceId);

  useEffect(() => {
    if (!selectedProvince) {
      return;
    }

    let ignore = false;
    const provinceName = selectedProvince.name;

    async function loadRegencies() {
      setIsLoadingRegencies(true);
      try {
        const res = await fetch(
          `/api/wilayah/regencies?province=${encodeURIComponent(provinceName)}`
        );
        const json = await res.json();

        if (!ignore) setRegencies(json.data ?? []);
      } catch (error) {
        console.error("Gagal memuat kabupaten/kota:", error);
        if (!ignore) setRegencies([]);
      } finally {
        if (!ignore) setIsLoadingRegencies(false);
      }
    }

    loadRegencies();

    return () => {
      ignore = true;
    };
  }, [selectedProvince]);

  const visibleRegencies = selectedProvince ? regencies : [];

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="text-sm font-medium">Provinsi</label>
        <select
          name="provinceId"
          value={selectedProvinceId}
          onChange={(e) => setSelectedProvinceId(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        >
          <option value="">Pilih Provinsi</option>
          {provinces.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">Kabupaten/Kota</label>
        <select
          name="city"
          defaultValue={defaultCity ?? ""}
          disabled={!selectedProvinceId || isLoadingRegencies}
          className="w-full border rounded px-3 py-2 text-sm mt-1 disabled:bg-gray-100"
        >
          <option value="">
            {isLoadingRegencies ? "Memuat..." : "Pilih Kabupaten/Kota"}
          </option>
          {visibleRegencies.map((r) => (
            <option key={r.code} value={r.name}>
              {r.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}