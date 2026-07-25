export default function Categories() {
  const categories = [
    "🖼️ Wall Decor",
    "💡 Lighting",
    "🪴 Plants",
    "🖥️ Desk Setup",
    "📦 Storage",
    "🏠 Home Essentials",
  ];

  return (
    <section
      style={{
        padding: "80px 60px",
        background: "#ffffff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "50px",
        }}
      >
        Shop by Category
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {categories.map((item) => (
          <div
            key={item}
            style={{
              background: "#f8f8f8",
              padding: "50px",
              borderRadius: "16px",
              textAlign: "center",
              fontSize: "22px",
              fontWeight: "600",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}