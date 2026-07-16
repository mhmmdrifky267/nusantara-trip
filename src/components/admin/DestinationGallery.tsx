"use client";

import { useState } from "react";
import Image from "next/image";
import { addDestinationImage } from "@/app/admin/(protected)/destinasi/actions";
import type { DestinationImage } from "@/generated/prisma/client";

export default function DestinationGallery({
  destinationId,
  images,
  heroImageUrl,
  deleteImageAction,
  setHeroAction,
}: {
  destinationId: string;
  images: DestinationImage[];
  heroImageUrl: string | null;
  deleteImageAction: (imageId: string) => Promise<void>;
  setHeroAction: (imageUrl: string) => Promise<void>;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError("");

    try {
      const sigRes = await fetch("/api/cloudinary-signature", { method: "POST" });
      if (!sigRes.ok) throw new Error("Gagal dapat izin upload");
      const { signature, timestamp, folder, apiKey, cloudName } = await sigRes.json();

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", apiKey);
      formData.append("timestamp", String(timestamp));
      formData.append("signature", signature);
      formData.append("folder", folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: formData }
      );

      if (!uploadRes.ok) throw new Error("Upload gagal");

      const data = await uploadRes.json();
      await addDestinationImage(destinationId, data.secure_url);
    } catch {
      setError("Gagal upload foto. Coba lagi.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Galeri Foto</h3>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {images.map((img) => (
          <div key={img.id} className="relative group">
            <div className="relative aspect-video rounded overflow-hidden">
              <Image src={img.imageUrl} alt="" fill className="object-cover" />
              {img.imageUrl === heroImageUrl && (
                <span className="absolute top-1 left-1 bg-yellow-400 text-gray-900 text-xs px-2 py-0.5 rounded">
                  Hero
                </span>
              )}
            </div>
            <div className="flex gap-1 mt-1">
              <button
                onClick={() => setHeroAction(img.imageUrl)}
                className="text-xs text-blue-600 underline flex-1"
              >
                Jadikan Hero
              </button>
              <button
                onClick={() => deleteImageAction(img.id)}
                className="text-xs text-red-600 underline"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      <label className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded cursor-pointer">
        {isUploading ? "Mengupload..." : "+ Upload Foto"}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </label>

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
}