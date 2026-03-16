"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  function handleSearch(term: string) {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      const params = new URLSearchParams();
      if (term) {
        params.set("q", term);
      }
      params.set("page", "1");
      router.push(`/posts?${params.toString()}`);
    }, 300);
  }

  return (
    <input
      type="search"
      placeholder="Search posts by title..."
      defaultValue={query}
      onChange={(e) => handleSearch(e.target.value)}
      className="w-full px-4 py-2 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
    />
  );
}
