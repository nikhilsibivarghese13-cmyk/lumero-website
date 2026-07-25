import "./globals.css";

export const metadata = {
  title: "LUMERO",
  description: "Modern spaces. Better living.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}