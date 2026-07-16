'use client';

import { useState } from "react";
import Image from "next/image";
import { addPackageImage, deletePackageImage } from "@/app/admin/(protected)/paket/[id]/actions";
import type { PackageImage } from "@/generated/prisma/client";

export default function ImageUploader({
  packageId,
  images,
}: {
  packageId: string;
  images: PackageImage[];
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
      await addPackageImage(packageId, data.secure_url);
    } catch {
      setError("Gagal upload foto. Coba lagi.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Foto Paket</h3>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {images.map((img) => (
          <div key={img.id} className="relative group">
            <div className="relative aspect-video rounded overflow-hidden">
              <Image src={img.imageUrl} alt="" fill className="object-cover" />
            </div>
            <form
              action={deletePackageImage.bind(null, img.id, packageId)}
              className="absolute top-1 right-1"
            >
              <button
                type="submit"
                className="bg-red-600 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition"
              >
                Hapus
              </button>
            </form>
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