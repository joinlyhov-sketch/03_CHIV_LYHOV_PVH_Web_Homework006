import Image from "next/image";
import CustomerHomepageCardComponent from "./_components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "./_components/ProductHomepageCardComponent";
import { Sidebar } from "@/components/ui/sidebar";
// import { AppSidebar } from "@/components/app-sidebar";
export default function Home() {
  return (
    <>
      <div className="flex gap-5 justify-center">
        <ProductHomepageCardComponent />
        <CustomerHomepageCardComponent />
      </div>
    </>
  );
}
