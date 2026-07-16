import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteBlogPost } from "./actions";

export default async function AdminBlogListPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">Blog</h1>
        <Link href="/admin/blog/baru" className="bg-blue-600 text-white text-sm px-4 py-2 rounded">
          + Tulis Artikel
        </Link>
      </div>

      <table className="w-full text-sm bg-white border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <th className="p-3">Judul</th>
            <th className="p-3">Status</th>
            <th className="p-3">Tanggal Publish</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-t">
              <td className="p-3">{post.title}</td>
              <td className="p-3">
                {post.isPublished ? (
                  <span className="text-green-600">Published</span>
                ) : (
                  <span className="text-gray-400">Draft</span>
                )}
              </td>
              <td className="p-3">
                {post.publishedAt
                  ? new Intl.DateTimeFormat("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }).format(post.publishedAt)
                  : "-"}
              </td>
              <td className="p-3 flex gap-2">
                <Link href={`/admin/blog/${post.id}/edit`} className="text-blue-600 underline">
                  Edit
                </Link>
                <form action={async () => { "use server"; await deleteBlogPost(post.id); }}>
                  <button type="submit" className="text-red-600 underline">Hapus</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}