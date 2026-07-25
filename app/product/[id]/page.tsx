"use client";

import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { products } from "../../data/products";
import Image from "next/image";
import Link from "next/link";
import { addToCart } from "../../lib/cart";

export default function ProductPage() {
  const params = useParams();

  const product = products.find(
    (p) => p.id === Number(params.id)
  );

  if (!product) {
    return (
      <>
        <Navbar />

        <section
          style={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            background: "#F6F3EE",
          }}
        >
          <h1>Product Not Found</h1>

          <Link
            href="/shop"
            style={{
              marginTop: "20px",
              background: "#111",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
            }}
          >
            Back to Shop
          </Link>
        </section>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section
        style={{
          background: "#F6F3EE",
          padding: "70px",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "70px",
            alignItems: "center",
          }}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={700}
            height={700}
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "25px",
              background: "#fff",
              padding: "25px",
              boxShadow: "0 10px 35px rgba(0,0,0,.08)",
            }}
          />

          <div>
            <p style={{ color: "#888" }}>
              {product.category}
            </p>

            <h1
              style={{
                fontSize: "52px",
                marginTop: "10px",
              }}
            >
              {product.name}
            </h1>

            <p
              style={{
                color: "#C89B3C",
                fontSize: "22px",
                marginTop: "10px",
              }}
            >
              {"★".repeat(product.rating)}
            </p>

            <h2
              style={{
                marginTop: "20px",
                fontSize: "42px",
              }}
            >
              ₹{product.price}
            </h2>

            <p
              style={{
                marginTop: "25px",
                lineHeight: 1.8,
                color: "#666",
              }}
            >
              {product.description}
            </p>

            <div
              style={{
                display: "flex",
                gap: "18px",
                marginTop: "40px",
              }}
            >
              <button
                onClick={() => {
                  addToCart(product);
                  alert("Product added to cart!");
                }}
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "18px 38px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                Add to Cart
              </button>

              <button
                style={{
                  background: "#fff",
                  border: "1px solid #ddd",
                  padding: "18px 38px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                ♡ Wishlist
              </button>
            </div>

            <div
              style={{
                background: "#fff",
                marginTop: "40px",
                padding: "25px",
                borderRadius: "18px",
              }}
            >
              <p>✅ In Stock</p>
              <p style={{ marginTop: "10px" }}>
                🚚 Free Shipping Across India
              </p>
              <p style={{ marginTop: "10px" }}>
                🔒 Secure Checkout
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}