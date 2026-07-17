"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import LoginRequiredModal from "./LoginRequiredModal";

type VehicleCardProps = {
  vehicle: {
    id: string;
    slug: string;
    name: string;
    capacity: number;
    pricePerDay: number | string;
    withDriver: boolean;
    category: { name: string };
    images: { imageUrl: string }[];
  };
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const detailUrl = `/sewa-mobil/${vehicle.slug}`;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!session) {
      setModalOpen(true);
      return;
    }
    router.push(detailUrl);
  };

  return (
    <>
      
        <a href={detailUrl}
        onClick={handleClick}
        className="border rounded-lg overflow-hidden hover:shadow-md transition cursor-pointer block"
      >
        {vehicle.images[0] ? (
          <div className="relative aspect-video">
            <Image src={vehicle.images[0].imageUrl} alt={vehicle.name} fill className="object-cover" />
          </div>
        ) : (
          <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
            Belum ada foto
          </div>
        )}
        <div className="p-3">
          <h3 className="font-medium">{vehicle.name}</h3>
          <p className="text-xs text-gray-500 mt-1">
            {vehicle.category.name} · {vehicle.capacity} orang
          </p>
          <p className="text-sm font-semibold mt-2">
            Rp{Number(vehicle.pricePerDay).toLocaleString("id-ID")}/hari
          </p>
          <p className="text-xs text-gray-400">
            {vehicle.withDriver ? "Dengan sopir" : "Lepas kunci"}
          </p>
        </div>
      </a>
      <LoginRequiredModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        redirectTo={detailUrl}
      />
    </>
  );
}