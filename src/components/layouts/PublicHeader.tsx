"use client";
import React, { useState } from "react";
import Link from "next/link";
import SearchBox from "../post/SearchBox";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";

export default function PublicHeader() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="to-blue-800 bg-gradient-to-tr">
      <header className="flex h-16 items-center justify-between px-4 border-b">
        {/* 左側：ブログタイトル */}
        <div>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" className="text-xl font-bold">
                  <NavigationMenuLink className="text-xl font-bold">
                    Blog
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* 右側：検索フォーム */}
        <div className="flex items-center gap-2">
          <SearchBox />
          <Button variant="outline" size="sm">
            検索
          </Button>
        </div>
      </header>
    </div>
  );
}
