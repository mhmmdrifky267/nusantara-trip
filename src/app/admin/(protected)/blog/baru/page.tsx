import BlogForm from "@/components/admin/BlogForm";
import { createBlogPost } from "../actions";

export default function CreateBlogPostPage() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-6">Tulis Artikel Baru</h1>
      <BlogForm action={createBlogPost} submitLabel="Simpan" />
      <p className="text-sm text-gray-500 mt-3 max-w-2xl">
        Setelah disimpan, kamu akan diarahkan ke halaman edit untuk upload foto cover.
      </p>
    </div>
  );
}