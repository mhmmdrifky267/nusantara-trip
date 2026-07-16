import type { BlogPost } from "@/generated/prisma/client";

export default function BlogForm({
  initialData,
  action,
  submitLabel,
}: {
  initialData?: BlogPost;
  action: (formData: FormData) => void;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4 bg-white p-6 rounded-lg border max-w-2xl">
      <div>
        <label className="text-sm font-medium">Judul Artikel</label>
        <input
          name="title"
          required
          defaultValue={initialData?.title}
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Ringkasan Singkat (excerpt)</label>
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={initialData?.excerpt ?? ""}
          placeholder="Muncul di halaman listing blog, di bawah judul"
          className="w-full border rounded px-3 py-2 text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Isi Artikel</label>
        <textarea
          name="content"
          required
          rows={12}
          defaultValue={initialData?.content}
          placeholder="Tulis isi artikel di sini. Pisahkan paragraf dengan baris kosong."
          className="w-full border rounded px-3 py-2 text-sm mt-1 font-mono"
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublished" defaultChecked={initialData?.isPublished} />
        Publish sekarang (kalau tidak dicentang, tersimpan sebagai draft)
      </label>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
        {submitLabel}
      </button>
    </form>
  );
}