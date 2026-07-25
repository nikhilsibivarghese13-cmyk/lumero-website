"use client";

import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (search.trim()) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      filtered = filtered.filter(
        (product) => product.category === category
      );
    }

    if (sort === "Price: Low to High") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "Price: High to Low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [search, category, sort]);

  return (
    <>
      <Navbar />

      <section
        style={{
          background: "#F6F3EE",
          minHeight: "100vh",
          padding: "80px 70px",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              fontSize: "52px",
              color: "#111",
              marginBottom: "12px",
            }}
          >
            Shop
          </h1>

          <p
            style={{
              color: "#666",
              fontSize: "18px",
              marginBottom: "50px",
            }}
          >
            Discover premium décor curated for modern living.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "50px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                minWidth: "280px",
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                fontSize: "16px",
                outline: "none",
              }}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                fontSize: "16px",
              }}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                fontSize: "16px",
              }}
            >
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "35px",
            }}
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "80px 0",
                  color: "#666",
                  fontSize: "20px",
                }}
              >
                No products found.
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}