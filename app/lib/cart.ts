export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description: string;
  featured: boolean;
  inStock: boolean;
  quantity: number;
};

const CART_KEY = "lumero-cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  const cart = localStorage.getItem(CART_KEY);

  if (!cart) return [];

  return JSON.parse(cart);
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product: Omit<CartItem, "quantity">) {
  const cart = getCart();

  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart(cart);
}

export function removeFromCart(id: number) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
}

export function increaseQuantity(id: number) {
  const cart = getCart();

  const item = cart.find((item) => item.id === id);

  if (item) {
    item.quantity++;
  }

  saveCart(cart);
}

export function decreaseQuantity(id: number) {
  const cart = getCart();

  const item = cart.find((item) => item.id === id);

  if (item && item.quantity > 1) {
    item.quantity--;
  }

  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
}