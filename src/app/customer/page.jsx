import React from "react";
import CustomerTable from "../_components/CustomerTable";
import CustomerSearch from "../_components/CustomerSearch";
import NoResults from "../_components/NoResults";

async function getCustomers() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/customers",
    { next: { revalidate: 60 } },
  );
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
}

export default async function CustomerPage({ searchParams }) {
  const data = await getCustomers();
  const allCustomers = data.payload;

  const { query } = await searchParams;
  const searchTerm = query?.toLowerCase() || "";

  const filteredCustomers = allCustomers.filter((customer) => {
    const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
    return (
      fullName.includes(searchTerm) ||
      customer.customerId.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="container mx-auto py-12 px-6">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          List of All Customer
        </h1>
        <CustomerSearch />
      </div>

      {filteredCustomers.length > 0 ? (
        <CustomerTable customers={filteredCustomers} />
      ) : (
        <NoResults query={query} />
      )}
    </div>
  );
}
