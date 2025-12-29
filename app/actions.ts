"use server";

import z from "zod";
import { postSchema } from "./schemas/blog";
import { fetchMutation } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { redirect } from "next/navigation";
import { getToken } from "@/lib/auth-server";
import { updateTag } from "next/cache";
import { Id } from "@/convex/_generated/dataModel";

export async function createBlogAction(values: z.infer<typeof postSchema>) {
  const parsed = postSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Invalid form data" };
  }

  const token = await getToken();
  let imageStorageId: Id<"_storage"> | undefined;
  if (parsed.data.image instanceof File) {
    const imageUrl = await fetchMutation(
      api.posts.generateImageUploadUrl,
      {},
      { token }
    );

    const uploadResult = await fetch(imageUrl, {
      method: "POST",
      headers: {
        "Content-Type": parsed.data.image.type,
      },
      body: parsed.data.image,
    });

    if (!uploadResult.ok) {
      return { error: "Failed to upload image" };
    }

    const { storageId } = await uploadResult.json();
    imageStorageId = storageId as Id<"_storage">;
  }

  await fetchMutation(
    api.posts.createPost,
    {
      title: parsed.data.title,
      body: parsed.data.content,
      imageStorageId,
    },
    { token }
  );

  updateTag("blog");
  redirect("/blog");
}
