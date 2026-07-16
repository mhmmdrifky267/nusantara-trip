"use server";

import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createBlogPost(formData: FormData) {
  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const isPublished = formData.get("isPublished") === "on";

  const post = await prisma.blogPost.create({
    data: {
      title,
      slug: slugify(title),
      excerpt: excerpt || null,
      content,
      isPublished,
      publishedAt: isPublished ? new Date() : null,
    },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect(`/admin/blog/${post.id}/edit`);
}

export async function updateBlogPost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const isPublished = formData.get("isPublished") === "on";

  const existing = await prisma.blogPost.findUnique({ where: { id } });

  await prisma.blogPost.update({
    where: { id },
    data: {
      title,
      excerpt: excerpt || null,
      content,
      isPublished,
      // Set publishedAt cuma sekali, saat PERTAMA KALI dipublish.
      // Kalau sudah pernah punya publishedAt, jangan ditimpa lagi.
      publishedAt: isPublished
        ? (existing?.publishedAt ?? new Date())
        : existing?.publishedAt ?? null,
    },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await prisma.blogPost.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function setCoverImage(id: string, imageUrl: string) {
  await prisma.blogPost.update({
    where: { id },
    data: { coverImage: imageUrl },
  });
  revalidatePath(`/admin/blog/${id}/edit`);
  revalidatePath(`/blog`);
}