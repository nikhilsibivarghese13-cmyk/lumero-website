export default function Footer() {
  return (
    <footer
      style={{
        background: "#111111",
        color: "#ffffff",
        padding: "70px 70px 25px",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: "60px",
        }}
      >
        {/* Brand */}

        <div>
          <h2
            style={{
              fontSize: "34px",
              marginBottom: "18px",
              letterSpacing: "2px",
            }}
          >
            LUMERO
          </h2>

          <p
            style={{
              color: "#bdbdbd",
              lineHeight: 1.8,
              fontSize: "16px",
              maxWidth: "320px",
            }}
          >
            Premium home décor curated for modern living.
            Beautiful spaces shouldn't be expensive.
          </p>
        </div>

        {/* Shop */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>Shop</h3>

          <p style={linkStyle}>Wall Decor</p>
          <p style={linkStyle}>Lighting</p>
          <p style={linkStyle}>Desk Setup</p>
          <p style={linkStyle}>Storage</p>
        </div>

        {/* Company */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>Company</h3>

          <p style={linkStyle}>About Us</p>
          <p style={linkStyle}>Contact</p>
          <p style={linkStyle}>Privacy Policy</p>
          <p style={linkStyle}>Terms & Conditions</p>
        </div>

        {/* Newsletter */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>
            Join our Newsletter
          </h3>

          <p
            style={{
              color: "#bdbdbd",
              marginBottom: "20px",
              lineHeight: 1.7,
            }}
          >
            Get exclusive offers and new arrivals directly in your inbox.
          </p>

          <input
            type="email"
            placeholder="Your email"
            style={{
              width: "100%",
              padding: "15px",
              borderRadius: "12px",
              border: "1px solid #444",
              background: "#1d1d1d",
              color: "#fff",
              marginBottom: "12px",
              outline: "none",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "15px",
              background: "#ffffff",
              color: "#111111",
              border: "none",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "15px",
            }}
          >
            Subscribe
          </button>
        </div>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #2a2a2a",
          margin: "50px 0 25px",
        }}
      />

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#9a9a9a",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <p>© 2026 LUMERO. All Rights Reserved.</p>

        <div
          style={{
            display: "flex",
            gap: "25px",
          }}
        >
          <span style={{ cursor: "pointer" }}>Instagram</span>
          <span style={{ cursor: "pointer" }}>Facebook</span>
          <span style={{ cursor: "pointer" }}>Pinterest</span>
          <span style={{ cursor: "pointer" }}>X</span>
        </div>
      </div>
    </footer>
  );
}

const linkStyle = {
  color: "#bdbdbd",
  marginBottom: "14px",
  cursor: "pointer",
  transition: "0.3s",
};