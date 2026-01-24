"use server";

import { addBlog, getBlogs, getBlogById, getPaginatedBlogs, getAdjacentBlogs } from "@/lib/blogs";
import { revalidatePath } from "next/cache";

export async function createBlogPost(formData: FormData) {
    const title = formData.get("title") as string;
    const category = formData.get("category") as string;
    const image = formData.get("image") as string;
    const excerpt = formData.get("excerpt") as string;
    const content = formData.get("content") as string;
    const tagsStr = formData.get("tags") as string;

    const tags = tagsStr ? tagsStr.split(",").map(t => t.trim()) : [];

    await addBlog({
        title,
        category,
        image: image || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        excerpt,
        content,
        tags
    });

    revalidatePath("/blog");
    return { success: true };
}

export async function fetchBlogs() {
    return await getBlogs();
}

export async function fetchPaginatedBlogs(page: number, limit: number, query?: string) {
    return await getPaginatedBlogs(page, limit, query);
}

export async function fetchBlogById(id: string) {
    return await getBlogById(id);
}

export async function fetchAdjacentBlogs(id: string) {
    return await getAdjacentBlogs(id);
}
