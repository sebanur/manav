import { getLocale, getTranslations } from "next-intl/server";
import type { FC } from "react";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import ClearButton from "@/components/cart/ClearButton";
import EmptyCart from "@/components/cart/EmptyCart";
import { resolveLocale } from "@/lib/localized";
import { getCart } from "@/service/server-api";

const CartPage: FC = async () => {
  const cart = await getCart(resolveLocale(await getLocale()));
  const t = await getTranslations("Cart");

  if (cart.items.length === 0) return <EmptyCart />;

  return (
    <div className="page">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">{t("title")}</h1>

      <div className="lg:flex gap-6">
        {/* Ürünler */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h2>
                {t("your-cart")} ({cart.items.length})
              </h2>

              <ClearButton />
            </div>

            <ul>
              {cart.items.map((item) => (
                <li key={item.grocery._id}>
                  <CartItem item={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sipariş Özeti */}
        <div className="lg:w-1/3">
          <CartSummary cart={cart} />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
