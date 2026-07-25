import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#ffffff",
        borderBottom: "1px solid #ececec",
        padding: "20px 70px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}

        <Link
          href="/"
          style={{
            textDecoration: "none",
            color: "#111",
          }}
        >
          <h1
            style={{
              fontSize: "30px",
              fontWeight: 800,
              letterSpacing: "2px",
              margin: 0,
            }}
          >
            LUMERO
          </h1>
        </Link>

        {/* Navigation */}

        <div
          style={{
            display: "flex",
            gap: "35px",
            alignItems: "center",
            fontWeight: 600,
            fontSize: "15px",
          }}
        >
          <Link href="/" style={linkStyle}>
            Home
          </Link>

          <Link href="/shop" style={linkStyle}>
            Shop
          </Link>

          <Link href="#" style={linkStyle}>
            About
          </Link>

          <Link href="#" style={linkStyle}>
            Contact
          </Link>
        </div>

        {/* Right Side */}

        <div
          style={{
            display: "flex",
            gap: "18px",
            fontSize: "22px",
            cursor: "pointer",
            alignItems: "center",
          }}
        >
          <span title="Search">🔍</span>
          <span title="Wishlist">♡</span>
          <span title="Cart">🛒</span>
          <span title="Account">👤</span>
        </div>
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#111",
  transition: "0.25s",
};