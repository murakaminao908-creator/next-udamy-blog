import React from "react";
import { GetPost, searchPost } from "@/lib/post";
import PostCard from "@/components/post/PostCard";
import { Post } from "@/types/post";

type searchParams = {
  search?: string;
};

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<searchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.search || "";

  const posts = query
    ? ((await searchPost(query)) as Post[])
    : ((await GetPost()) as Post[]);

  // const posts = (await GetPost()) as Post[];

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
