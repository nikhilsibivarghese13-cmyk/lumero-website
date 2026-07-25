"use client";

import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description: string;
  featured: boolean;
  inStock: boolean;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "22px",
          overflow: "hidden",
          boxShadow: "0 10px 28px rgba(0,0,0,.08)",
          transition: "all .25s ease",
          cursor: "pointer",
          height: "100%",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow =
            "0 18px 40px rgba(0,0,0,.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 10px 28px rgba(0,0,0,.08)";
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          style={{
            width: "100%",
            height: "270px",
            objectFit: "cover",
          }}
        />

        <div
          style={{
            padding: "24px",
          }}
        >
          <p
            style={{
              color: "#888",
              fontSize: "14px",
              marginBottom: "8px",
            }}
          >
            {product.category}
          </p>

          <h3
            style={{
              margin: 0,
              color: "#111",
              fontSize: "20px",
            }}
          >
            {product.name}
          </h3>

          <p
            style={{
              color: "#C89B3C",
              marginTop: "10px",
              marginBottom: "12px",
              fontSize: "16px",
            }}
          >
            {"★".repeat(product.rating)}
          </p>

          <h2
            style={{
              margin: 0,
              color: "#111",
              fontSize: "28px",
            }}
          >
            ₹{product.price}
          </h2>

          <button
            style={{
              marginTop: "22px",
              width: "100%",
              padding: "15px",
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            View Product
          </button>
        </div>
      </div>
    </Link>
  );
}