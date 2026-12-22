import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage";

export const metadata: Metadata = {
  title: "Cart | CreatiVision",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <CartPage />;
}
