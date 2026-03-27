"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { LayoutGrid, Users, Book, Settings, BookMinus } from "lucide-react";
import { useRouter } from "next/navigation";

const menu = [
  { title: "Products", url: "/product", icon: LayoutGrid },
  { title: "Customers", url: "/customer", icon: Users },
  { title: "Categories", url: "/category", icon: Book },
  { title: "Settings", url: "/setting", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Sidebar collapsible="icon" className="group">
      <SidebarHeader className="p-2">
        <div
          onClick={() => router.push("/")}
          className="flex items-center gap-2 p-2 rounded-xl hover:bg-black/10
          group-data-[collapsible=icon]:justify-center"
        >
          <div className="bg-cyan-200 p-2 rounded-lg">
            <BookMinus className="w-5 h-5" />
          </div>

          <div className="group-data-[collapsible=icon]:hidden">
            <div className="flex gap-1">
              <p className="font-semibold text-cyan-500">HRD</p>
              <p className="font-bold text-blue-600">SHOP</p>
            </div>
            <p className="text-xs text-gray-400">ADMIN V2.0</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 mt-4">
        <p className="text-xs text-gray-400 mb-3 ml-2 group-data-[collapsible=icon]:hidden">
          MAIN MENU
        </p>

        <div className="space-y-2">
          {menu.map((item, i) => {
            const isActive = pathname === item.url;

            return (
              <Link key={i} href={item.url}>
                <div
                  className={`flex items-center rounded-lg cursor-pointer transition
                  ${
                    isActive
                      ? "bg-cyan-300 text-black"
                      : "hover:bg-cyan-50 text-gray-700"
                  }

                  px-3 py-2 gap-3
                  group-data-[collapsible=icon]:justify-center
                  group-data-[collapsible=icon]:px-2
                  group-data-[collapsible=icon]:gap-0
                  `}
                >
                  <item.icon className="w-5 h-5 text-cyan-500 shrink-0" />

                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
