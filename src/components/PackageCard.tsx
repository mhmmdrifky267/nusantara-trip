"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import LoginRequiredModal from "./LoginRequiredModal";

type PackageCardProps = {
  pkg: {
    id: string;
    slug: string;
    name: string;
    durationDays: number;
    durationNights: number;
    shortDescription: string | null;
    category: { name: string };
    destinations?: { destination: { name: string } }[];
    images?: { imageUrl: string }[];
  };
};

export default function PackageCard({ pkg }: PackageCardProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const detailUrl = `/paket/${pkg.slug}`;
  const coverImage = pkg.images?.[0]?.imageUrl;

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
        className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer block bg-white"
      >
        <div className="relative aspect-4/3 bg-gray-100">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={pkg.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
              Belum ada foto
            </div>
          )}
          <span className="absolute top-3 left-3 bg-blue-700 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {pkg.durationDays}D{pkg.durationNights}N
          </span>
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">{pkg.category.name}</p>
          <h2 className="font-semibold text-lg mt-1 group-hover:text-blue-700 transition-colors">
            {pkg.name}
          </h2>
          <p className="text-sm mt-2 text-gray-600 line-clamp-2">{pkg.shortDescription}</p>
          <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
            {pkg.destinations?.map((d) => d.destination.name).join(", ")}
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