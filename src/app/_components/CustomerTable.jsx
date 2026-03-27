import React from "react";
import { Calendar, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CustomerTable({ customers }) {
  return (
    <div className="w-full bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-400 text-xs uppercase tracking-widest border-bottom border-slate-50">
            <th className="px-8 py-6 font-bold">Customer Name</th>
            <th className="px-8 py-6 font-bold">Birthdate</th>
            <th className="px-8 py-6 font-bold">Amount Spent</th>
            <th className="px-8 py-6 font-bold text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {customers.map((customer) => (
            <tr
              key={customer.customerId}
              className="group hover:bg-slate-50/50 transition-colors"
            >
              <td className="px-8 py-5">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800 text-sm">
                    {customer.firstName} {customer.lastName}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                    ID: {customer.customerId.substring(0, 8).toUpperCase()}...
                  </span>
                </div>
              </td>
              <td className="px-8 py-5">
                <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                  <Calendar className="size-3.5 text-slate-300" />
                  {customer.birthDate}
                </div>
              </td>
              <td className="px-8 py-5">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 font-black text-sm">
                  ${customer.moneySpent.toLocaleString()}
                </span>
              </td>
              <td className="px-8 py-5">
                <div className="flex justify-center">
                  <Link href={`/customer/${customer.customerId}`}>
                    <Button
                      variant="outline"
                      className="h-9 px-4 rounded-xl border-slate-200 text-slate-600 font-bold text-xs flex gap-2 hover:bg-white hover:border-slate-300 transition-all shadow-sm"
                    >
                      <Eye className="size-3.5" />
                      View Profile
                    </Button>
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
