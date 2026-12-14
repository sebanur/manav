import { getTranslations } from "next-intl/server";
import type { FC } from "react";
import { Link } from "@/i18n/navigation";
import { formatPrice, roundMoney } from "@/lib/format";
import type { Basket } from "@/types";
import CheckoutForm from "./CheckoutForm";

interface Props {
  cart: Basket;
}

const CartSummary: FC<Props> = async ({ cart }) => {
  const t = await getTranslations("Cart");
  const total = roundMoney(
    cart.items.reduce(
      (acc, item) => acc + item.quantity * item.grocery.price,
      0,
    ),
  );

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden p-6 lg:sticky lg:top-28 mt-4">
      <h2 className="font-semibold">{t("summary")}</h2>

      <div className="space-y-3 mt-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>{t("products-total")}</span>
          <span className="font-semibold text-lg text-green-600">
            {formatPrice(total)}
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>{t("shipping")}</span>
          <span className="font-semibold text-lg">{t("free")}</span>
        </div>

        <hr />

        <div className="flex justify-between text-gray-600">
          <span>{t("total")}</span>
          <span className="font-semibold text-lg text-green-600">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      <CheckoutForm mode="cart" total={total} />

      <Link
        href="/"
        className="block text-center mt-4 text-green-600 hover:underline"
      >
        {t("continue-shopping")}
      </Link>
    </div>
  );
};

export default CartSummary;
