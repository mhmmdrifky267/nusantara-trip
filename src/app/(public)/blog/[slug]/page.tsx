import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post || !post.isPublished) notFound();

  return (
    <main className="max-w-2xl mx-auto p-6">
      {post.coverImage && (
        <div className="relative aspect-video rounded-lg overflow-hidden mb-6">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
        </div>
      )}

      <h1 className="text-3xl font-bold">{post.title}</h1>
      {post.publishedAt && (
        <p className="text-sm text-gray-400 mt-2">
          {new Intl.DateTimeFormat("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }).format(post.publishedAt)}
        </p>
      )}

      <article className="prose prose-sm max-w-none mt-6 whitespace-pre-line">
        {post.content}
      </article>
    </main>
  );
}