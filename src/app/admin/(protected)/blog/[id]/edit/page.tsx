import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import BlogCoverUploader from "@/components/admin/BlogCoverUploader";
import { updateBlogPost } from "../../actions";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await prisma.blogPost.findUnique({ where: { id } });

  if (!post) notFound();

  const updateWithId = updateBlogPost.bind(null, id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-6">Edit Artikel: {post.title}</h1>
        <BlogForm initialData={post} action={updateWithId} submitLabel="Simpan Perubahan" />
      </div>

      <BlogCoverUploader postId={post.id} coverImage={post.coverImage} />
    </div>
  );
}