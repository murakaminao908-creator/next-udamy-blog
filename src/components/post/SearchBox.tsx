"use client";
import React from "react";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const router = useRouter();

  // デバウンス処理
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  //debouncedSearchが更新されたらページ遷移
  useEffect(() => {
    if (debouncedSearch) {
      console.log("検索処理を実行:", debouncedSearch);
      router.push(`/?search=${debouncedSearch.trim()}`);
    } else {
      router.push(`/`);
    }
  }, [debouncedSearch, router]);

  return (
    <div>
      <Input
        className="w-[240px] bg-white"
        placeholder="記事を検索..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
