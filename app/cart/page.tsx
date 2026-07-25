"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import Image from "next/image";

import {
  getCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  CartItem,
} from "../lib/cart";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  function refreshCart() {
    setCartItems(getCart());
  }

  useEffect(() => {
    refreshCart();
  }, []);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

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
              marginBottom: "50px",
              color: "#111",
            }}
          >
            Shopping Cart
          </h1>

          {cartItems.length === 0 ? (
            <div
              style={{
                background: "#fff",
                padding: "70px",
                borderRadius: "20px",
                textAlign: "center",
              }}
            >
              <h2>Your cart is empty.</h2>

              <Link
                href="/shop"
                style={{
                  display: "inline-block",
                  marginTop: "25px",
                  padding: "16px 30px",
                  background: "#111",
                  color: "#fff",
                  borderRadius: "12px",
                  textDecoration: "none",
                }}
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "40px",
              }}
            >
              <div>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: "#fff",
                      borderRadius: "20px",
                      padding: "20px",
                      display: "flex",
                      gap: "20px",
                      alignItems: "center",
                      marginBottom: "25px",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={140}
                      height={140}
                      style={{
                        borderRadius: "15px",
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <h3>{item.name}</h3>

                      <p
                        style={{
                          color: "#666",
                          marginTop: "10px",
                        }}
                      >
                        ₹{item.price}
                      </p>

                      <div
                        style={{
                          display: "flex",
                          gap: "12px",
                          alignItems: "center",
                          marginTop: "20px",
                        }}
                      >
                        <button
                          onClick={() => {
                            decreaseQuantity(item.id);
                            refreshCart();
                          }}
                        >
                          −
                        </button>

                        <strong>{item.quantity}</strong>

                        <button
                          onClick={() => {
                            increaseQuantity(item.id);
                            refreshCart();
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        refreshCart();
                      }}
                      style={{
                        background: "#111",
                        color: "#fff",
                        border: "none",
                        padding: "12px 20px",
                        borderRadius: "10px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "30px",
                  height: "fit-content",
                }}
              >
                <h2>Order Summary</h2>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "30px",
                  }}
                >
                  <span>Subtotal</span>
                  <strong>₹{subtotal}</strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "15px",
                  }}
                >
                  <span>Shipping</span>
                  <strong>Free</strong>
                </div>

                <hr style={{ margin: "25px 0" }} />

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "24px",
                    fontWeight: 700,
                  }}
                >
                  <span>Total</span>
                  <span>₹{subtotal}</span>
                </div>

                <Link
                  href="/checkout"
                  style={{
                    display: "block",
                    width: "100%",
                    marginTop: "30px",
                    padding: "18px",
                    background: "#111",
                    color: "#fff",
                    textAlign: "center",
                    textDecoration: "none",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}