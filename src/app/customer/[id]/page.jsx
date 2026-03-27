import React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  User,
  Calendar,
  Wallet,
  Fingerprint,
  Pencil,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

async function getCustomer(id) {
  const res = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/customers/${id}`,
    {
      cache: "no-store",
    },
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function CustomerDetailPage({ params }) {
  const { id } = await params;
  const data = await getCustomer(id);
  const customer = data?.payload;

  if (!customer) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-xl font-bold text-slate-800">Customer not found</h2>
        <Link href="/customers" className="text-blue-600 mt-2">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50/50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 overflow-hidden flex flex-col md:flex-row border border-white">
        {/* Left Side: Avatar Section */}
        <div className="w-full md:w-1/3 bg-slate-50/50 p-12 flex flex-col items-center justify-center border-r border-slate-100">
          <div className="relative size-40 rounded-full bg-white p-2 shadow-inner mb-6 flex items-center justify-center border border-slate-100">
            <div className="size-full rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
              <User className="size-20 text-slate-400 fill-slate-400" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">
            {customer.firstName} {customer.lastName}
          </h2>
        </div>

        <div className="flex-1 p-12">
          <Link
            href="/customers"
            className="inline-flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-10 hover:text-slate-900 transition-colors"
          >
            <ChevronLeft className="size-4" />
            Back to Customer Table
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12 mb-12">
            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">
                Full Name
              </p>
              <div className="flex items-center gap-3">
                <User className="size-4 text-amber-500" />
                <span className="font-bold text-slate-700 text-lg">
                  {customer.firstName} {customer.lastName}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">
                Total Spent
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-50 p-1.5 rounded-md">
                  <Wallet className="size-4 text-emerald-500" />
                </div>
                <span className="font-black text-slate-800 text-2xl">
                  ${customer.moneySpent}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">
                Birthdate
              </p>
              <div className="flex items-center gap-3">
                <Calendar className="size-4 text-amber-500" />
                <span className="font-bold text-slate-700 text-lg">
                  {customer.birthDate}
                </span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">
                Account ID
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 break-all">
                <span className="text-[11px] font-mono font-medium text-slate-400 leading-none">
                  {customer.customerId}
                </span>
              </div>
            </div>
          </div>
          \{" "}
          <div className="flex items-center gap-4">
            <Button className="flex-1 h-14 bg-[#0f172a] hover:bg-slate-800 text-white rounded-2xl font-bold shadow-lg shadow-slate-200 transition-all active:scale-95 flex gap-2">
              <Pencil className="size-4" />
              Edit Profile
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-14 bg-red-50 hover:bg-red-100 border-red-100 text-red-500 rounded-2xl font-bold transition-all active:scale-95 flex gap-2"
            >
              <Trash2 className="size-4" />
              Delete This User
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
