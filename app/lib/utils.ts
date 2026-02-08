import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  const dollars = price / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(dollars);
}

export function calculateDiscountedPrice(price: number, discount: number) {
  if (discount <= 0 || discount >= 100) {
    return price;
  }
  const discountedPrice = price - (price * discount) / 100;
  return discountedPrice;
}
