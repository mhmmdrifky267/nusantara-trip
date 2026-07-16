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
        const res = await fetch("https://wilayah.id/api/provinces.json");
        const json = await res.json();
        const match = json.data.find(
          (p: { code: string; name: string }) => p.name === provinceName
        );

        if (!match) {
          if (!ignore) setRegencies([]);
          return;
        }

        const resRegencies = await fetch(
          `https://wilayah.id/api/regencies/${match.code}.json`
        );
        const jsonRegencies = await resRegencies.json();

        if (!ignore) setRegencies(jsonRegencies.data ?? []);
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