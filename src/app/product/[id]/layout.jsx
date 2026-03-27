import React from "react";

export default function ProductDetailLayout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto">{children}</div>
    </div>
  );
}
