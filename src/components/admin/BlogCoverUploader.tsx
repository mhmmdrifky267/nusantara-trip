"use client";

import { useState } from "react";
import Image from "next/image";
import { setCoverImage } from "@/app/admin/(protected)/blog/actions";

export default function BlogCoverUploader({
  postId,
  coverImage,
}: {
  postId: string;
  coverImage: string | null;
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
      await setCoverImage(postId, data.secure_url);
    } catch {
      setError("Gagal upload foto. Coba lagi.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-3">Cover Artikel</h3>

      {coverImage && (
        <div className="relative aspect-video rounded overflow-hidden mb-4 max-w-md">
          <Image src={coverImage} alt="" fill className="object-cover" />
        </div>
      )}

      <label className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded cursor-pointer">
        {isUploading ? "Mengupload..." : coverImage ? "Ganti Cover" : "+ Upload Cover"}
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