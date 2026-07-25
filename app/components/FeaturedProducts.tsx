"use client";

import { products } from "../data/products";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function FeaturedProducts() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <section
      style={{
        padding: "100px 70px",
        background: "#F6F3EE",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "46px",
          fontWeight: 700,
          color: "#111",
          marginBottom: "15px",
        }}
      >
        Featured Collection
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          fontSize: "18px",
          marginBottom: "60px",
        }}
      >
        Curated pieces chosen for modern living.
      </p>

      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "35px",
        }}
      >
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
        }}
      >
        <Link href="/shop">
          <button
            style={{
              background: "#111",
              color: "#fff",
              padding: "16px 36px",
              border: "none",
              borderRadius: "999px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            View All Products →
          </button>
        </Link>
      </div>
    </section>
  );
}