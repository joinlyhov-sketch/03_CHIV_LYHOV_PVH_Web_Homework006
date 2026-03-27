import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function IsolatedNotFound() {
  return (
    <main className="relative flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-[12rem] font-black text-slate-100 absolute opacity-50 -z-10 select-none">
        404
      </h1>

      <div className="relative z-10 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight">
          Oops! Page not found.
        </h2>

        <p className="text-slate-500 max-w-md mx-auto mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable. Dont worry, our products are
          still here!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full max-w-sm">
          <Button
            asChild
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-xl font-bold shadow-lg shadow-blue-200"
          >
            <Link href="/" className="flex items-center gap-2">
              <Home className="size-4" />
              Back to Homepage
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="flex-1 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 h-12 rounded-xl font-bold"
          >
            <Link href="/products" className="flex items-center gap-2">
              <Search className="size-4" />
              Browse Products
            </Link>
          </Button>
        </div>

        <p className="mt-16 text-sm text-slate-400 font-medium">
          Need help?{" "}
          <Link href="/support" className="text-blue-600 hover:underline">
            Contact Support
          </Link>
        </p>
      </div>
    </main>
  );
}
