"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { User, CreditCard, Settings, Package } from "lucide-react";

export function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarImage src="/avatar.png" />
            <AvatarFallback className="bg-amber-100 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-amber-300 flex items-center justify-center">
                <Package className="w-4 h-4 text-amber-800" />
              </div>
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col leading-tight text-left">
            <span className="text-sm font-semibold text-gray-900">
              Admin User
            </span>
            <span className="text-xs text-gray-500">KSHRD</span>
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64 rounded-xl shadow-lg p-2"
      >
        <div className="px-3 py-2">
          <p className="text-sm font-semibold">Admin User</p>
          <p className="text-xs text-gray-500">admin@hrdshop.com</p>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <User className="w-4 h-4 text-gray-500" />
          My Profile
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <CreditCard className="w-4 h-4 text-gray-500" />
          Billing
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <Settings className="w-4 h-4 text-gray-500" />
          Settings
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
