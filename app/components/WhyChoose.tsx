export default function WhyChoose() {
  const features = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      text: "Quick and reliable delivery across India.",
    },
    {
      icon: "🏆",
      title: "Premium Quality",
      text: "Carefully selected products made to last.",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      text: "Safe and trusted payment methods.",
    },
    {
      icon: "💬",
      title: "24/7 Support",
      text: "We're always here to help you.",
    },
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
        Why Choose Lumero
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "25px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {features.map((feature) => (
          <div
            key={feature.title}
            style={{
              background: "#f8f8f8",
              padding: "35px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "48px" }}>{feature.icon}</div>

            <h3 style={{ marginTop: "20px" }}>
              {feature.title}
            </h3>

            <p
              style={{
                marginTop: "15px",
                color: "#666",
                lineHeight: "1.6",
              }}
            >
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}