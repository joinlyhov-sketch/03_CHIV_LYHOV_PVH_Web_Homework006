import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function CardComponent({ product }) {
  return (
    <div className="w-full bg-white rounded-[2.5rem] p-4 shadow-xl shadow-slate-100 border border-slate-50 transition-all duration-300 hover:shadow-2xl group flex flex-col justify-between">
      <div>
        <div className="relative w-full aspect-4/3 rounded-[2rem] overflow-hidden bg-[#0f172a]">
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <span className="text-[10px] font-bold text-white uppercase tracking-widest px-1">
              New
            </span>
            <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
              <Star className="size-3 fill-amber-400 text-amber-400" />
              <span className="text-[11px] font-bold text-slate-800">4.9</span>
            </div>
          </div>

          <Image
            src={"/img/headphones.png"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="px-2 py-6">
          <div className="flex justify-between items-start mb-2 gap-2">
            <div className="flex-1">
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter mb-1">
                {product.categoryId === "46da78cb-e146-4553-9376-f070ddbace32"
                  ? "Sports Gear"
                  : "Tech Gadget"}
              </p>
              <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight line-clamp-1">
                {product.name}
              </h3>
            </div>
            <span className="text-xl font-black text-slate-800">
              ${product.price}
            </span>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2 min-h-[40px]">
            {product.description}
          </p>
        </div>
      </div>

      <Link href={`/product/${product.productId}`} className="px-2 pb-2">
        <Button className="w-full h-14 bg-[#0f172a] hover:bg-slate-800 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-slate-200">
          View Product
          <ArrowUpRight className="size-4" />
        </Button>
      </Link>
    </div>
  );
}
