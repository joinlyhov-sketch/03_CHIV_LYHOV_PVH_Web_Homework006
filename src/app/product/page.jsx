import React from "react";
import CardComponent from "../_components/CardConponent";
import SearchInput from "../_components/SearchInput";
import NoResults from "../_components/NoResults"; // Import the new client component

async function getProducts() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/products",
    { next: { revalidate: 60 } },
  );
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function ProductPage({ searchParams }) {
  const data = await getProducts();
  const allProducts = data.payload;

  const { query } = await searchParams;
  const searchTerm = query?.toLowerCase() || "";

  const filteredProducts = allProducts.filter((product) => {
    return (
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pr-4">
        <h1 className="ml-4 text-4xl font-black text-slate-800 tracking-tight mb-4 md:mb-0">
          List of All Products
        </h1>
        <SearchInput />
      </div>

      {filteredProducts.length > 0 ? (
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4">
          {filteredProducts.map((product) => (
            <CardComponent key={product.productId} product={product} />
          ))}
        </main>
      ) : (
        /* Use the Client Component here to handle the click */
        <NoResults query={query} />
      )}
    </div>
  );
}
