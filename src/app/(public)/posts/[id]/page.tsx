import React from "react";
import { GetPosts } from "@/lib/post";
import { notFound } from "next/navigation";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { ja } from "date-fns/locale";
import { format } from "date-fns";

type Params = {
  params: {
    id: string;
  };
};

export default async function PostPage({ params }: Params) {
  const { id } = await params;
  const post = await GetPosts(id);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-3xl mx-auto">
        {post.topImage && (
          <div className="relative w-full h-64 lgh:h-96">
            <Image
              src={post.topImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>
        )}
        <CardHeader>
          <div className="flex items-center justify-between text-sm text-grey-500 mb-2">
            <p className="text-sm text-gray-500">投稿者: {post.author.name}</p>
            <time className="text-sm text-gray-500">
              {format(new Date(post.createdAt), "yyyy年MM月dd日", {
                locale: ja,
              })}
            </time>
          </div>
          <CardTitle className="text-3xl font-bold ">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>{post.content}</CardContent>
      </Card>
    </div>
  );
}
