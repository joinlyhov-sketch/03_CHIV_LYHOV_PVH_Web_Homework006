"use client";

import { useRouter } from "next/navigation";

export default function NoResults({ query }) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-24">
      <p className="text-slate-400 text-xl font-medium">
        No results found for {query}
      </p>
      <button
        onClick={() => router.push("/products")}
        className="mt-4 text-blue-600 font-bold hover:underline"
      >
        Clear all filters
      </button>
    </div>
  );
}
