"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getCart, CartItem } from "../lib/cart";

export default function CheckoutPage() {
  const router = useRouter();

  const [payment, setPayment] = useState("Cash on Delivery");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const total = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  function placeOrder() {
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    localStorage.removeItem("lumero-cart");
    router.push("/success");
  }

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
            Checkout
          </h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "40px",
            }}
          >
            {/* LEFT */}

            <div
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "35px",
              }}
            >
              <h2>Shipping Address</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginTop: "30px",
                }}
              >
                <input placeholder="First Name" style={inputStyle} />
                <input placeholder="Last Name" style={inputStyle} />
                <input placeholder="Email" style={inputStyle} />
                <input placeholder="Phone Number" style={inputStyle} />
                <input placeholder="City" style={inputStyle} />
                <input placeholder="State" style={inputStyle} />
                <input placeholder="PIN Code" style={inputStyle} />
                <input
                  defaultValue="India"
                  placeholder="Country"
                  style={inputStyle}
                />
              </div>

              <textarea
                placeholder="Full Address"
                style={{
                  ...inputStyle,
                  width: "100%",
                  height: "120px",
                  marginTop: "20px",
                  resize: "none",
                }}
              />

              <h2
                style={{
                  marginTop: "40px",
                }}
              >
                Payment Method
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                  marginTop: "20px",
                }}
              >
                <label>
                  <input
                    type="radio"
                    checked={payment === "Cash on Delivery"}
                    onChange={() =>
                      setPayment("Cash on Delivery")
                    }
                  />{" "}
                  Cash on Delivery
                </label>

                <label>
                  <input
                    type="radio"
                    checked={payment === "Online Payment"}
                    onChange={() =>
                      setPayment("Online Payment")
                    }
                  />{" "}
                  Online Payment
                </label>
              </div>
            </div>

            {/* RIGHT */}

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
                  marginTop: "25px",
                }}
              >
                {cartItems.length === 0 ? (
                  <p>Your cart is empty.</p>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "15px",
                      }}
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))
                )}
              </div>

              <hr style={{ margin: "25px 0" }} />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "15px",
                }}
              >
                <span>Shipping</span>
                <strong>Free</strong>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
              >
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                onClick={placeOrder}
                style={{
                  width: "100%",
                  marginTop: "30px",
                  padding: "18px",
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                Place Order
              </button>

              <div
                style={{
                  marginTop: "30px",
                  color: "#666",
                  lineHeight: 1.8,
                }}
              >
                🚚 Free Shipping
                <br />
                🔒 Secure Checkout
                <br />
                💳 Safe Payments
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "16px",
  outline: "none",
} as const;