import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  Heart,
  Share2,
  ShoppingCart,
  Plus,
  Minus,
} from "lucide-react";

async function getProduct(id) {
  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${id}`,
    {
      cache: "no-store",
    },
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const data = await getProduct(id);
  const product = data?.payload;

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link href="/products" className="text-blue-600 hover:underline mt-4">
          Return to products
        </Link>
      </div>
    );
  }
  const Price = Math.round(product.price * 1.2);

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="relative group">
          <div className="relative aspect-[4/3] rounded-[3rem] bg-[#f8f9fa] overflow-hidden flex items-center justify-center p-12">
            <div className="absolute top-8 left-8 flex flex-col gap-2">
              <span className="bg-[#0f172a] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                New Arrival
              </span>
              <span className="bg-blue-50 text-blue-500 text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
                Free Shipping
              </span>
            </div>

            <div className="absolute top-8 right-8 flex flex-col gap-3">
              <button className="p-3 bg-white rounded-full shadow-md hover:text-red-500 transition-colors">
                <Heart className="size-5" />
              </button>
              <button className="p-3 bg-white rounded-full shadow-md hover:text-blue-500 transition-colors">
                <Share2 className="size-5" />
              </button>
            </div>

            <Image
              src={`/img/headphones.png`}
              alt={product.name}
              width={600}
              height={600}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        <div className="flex flex-col py-4">
          <Link
            href="/products"
            className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-8 hover:text-slate-600 transition-colors"
          >
            <ChevronLeft className="size-4" />
            Back to Product
          </Link>

          <span className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-4">
            Premium Experience
          </span>

          <h1 className="text-5xl md:text-6xl font-black text-[#0f172a] tracking-tight leading-[1.1] mb-6">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-4xl font-black text-[#0f172a]">
              ${product.price}
            </span>
            <div className="flex flex-col">
              <span className="text-slate-300 line-through font-bold text-lg">
                ${Price}
              </span>
              <span className="text-emerald-500 font-bold text-[10px] uppercase tracking-wider">
                Save 20% Today
              </span>
            </div>
          </div>

          <div className="border-l-4 border-blue-100 pl-6 mb-10">
            <p className="text-slate-500 text-lg leading-relaxed max-w-md">
              {product.description}
            </p>
          </div>

          <div className="mb-10">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">
              Select Quantity
            </span>
            <div className="inline-flex items-center bg-slate-50 rounded-2xl p-2 gap-6 border border-slate-100">
              <button className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
                <Minus className="size-4 text-slate-600" />
              </button>
              <span className="text-xl font-black text-slate-800 w-4 text-center">
                1
              </span>
              <button className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
                <Plus className="size-4 text-slate-600" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 h-16 bg-[#0f172a] hover:bg-slate-800 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-slate-200">
              <ShoppingCart className="size-5" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-16 border-slate-200 text-slate-800 rounded-2xl font-bold hover:bg-slate-50"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
