export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  featured: boolean;
  inStock: boolean;
  badge?: "New" | "Best Seller" | "Limited";
}

export const products: Product[] = [
  {
    id: 1,
    name: "Modern Wall Clock",
    category: "Wall Decor",
    price: 999,
    rating: 5,
    image: "/clock.png",
    description:
      "A modern minimalist wall clock designed to elevate your living space.",
    featured: true,
    inStock: true,
    badge: "Best Seller",
  },

  {
    id: 2,
    name: "Minimal Table Lamp",
    category: "Lighting",
    price: 1499,
    rating: 5,
    image: "/lamp.png",
    description:
      "Elegant table lamp with warm ambient lighting for modern interiors.",
    featured: true,
    inStock: true,
    badge: "New",
  },

  {
    id: 3,
    name: "Artificial Plant",
    category: "Plants",
    price: 799,
    rating: 4,
    image: "/plant.png",
    description:
      "Premium artificial plant that adds greenery without maintenance.",
    featured: true,
    inStock: true,
    badge: "Limited",
  },

  {
    id: 4,
    name: "Floating Wooden Shelf",
    category: "Storage",
    price: 1299,
    rating: 5,
    image: "/shelf.png",
    description:
      "Minimal floating shelf crafted for modern Scandinavian interiors.",
    featured: true,
    inStock: true,
    badge: "Best Seller",
  },
];