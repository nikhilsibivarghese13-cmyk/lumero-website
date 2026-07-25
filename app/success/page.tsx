"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SuccessPage() {
  return (
    <>
      <Navbar />

      <section
        style={{
          background: "#F6F3EE",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "60px",
            borderRadius: "24px",
            textAlign: "center",
            maxWidth: "700px",
            width: "100%",
            boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              fontSize: "80px",
              marginBottom: "20px",
            }}
          >
            🎉
          </div>

          <h1
            style={{
              fontSize: "42px",
              color: "#111",
              marginBottom: "20px",
            }}
          >
            Order Placed Successfully!
          </h1>

          <p
            style={{
              color: "#666",
              fontSize: "18px",
              lineHeight: "1.8",
              marginBottom: "40px",
            }}
          >
            Thank you for shopping with <strong>LUMERO</strong>.
            <br />
            We've received your order and will begin processing it shortly.
          </p>

          <div
            style={{
              background: "#F6F3EE",
              padding: "25px",
              borderRadius: "16px",
              marginBottom: "40px",
            }}
          >
            <h3
              style={{
                marginBottom: "10px",
              }}
            >
              What's Next?
            </h3>

            <p style={{ color: "#666", lineHeight: "1.8" }}>
              ✔ Order confirmation
              <br />
              ✔ Packing your products
              <br />
              ✔ Shipping updates
              <br />
              ✔ Fast doorstep delivery
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/shop"
              style={{
                padding: "16px 30px",
                background: "#111",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "12px",
                fontWeight: 600,
              }}
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              style={{
                padding: "16px 30px",
                border: "2px solid #111",
                color: "#111",
                textDecoration: "none",
                borderRadius: "12px",
                fontWeight: 600,
              }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}