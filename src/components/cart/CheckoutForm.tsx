"use client";

import { useLocale, useTranslations } from "next-intl";
import { type FC, type SubmitEvent, useState } from "react";
import { TbShoppingCartCheck } from "react-icons/tb";
import { toast } from "react-toastify";
import { formatPrice } from "@/lib/format";
import { MIN_ORDER_AMOUNT } from "@/lib/validation";
import { checkoutBasket, checkoutSingleItem } from "@/service/basket-service";

type Props =
  | { mode: "cart"; total: number }
  | { mode: "single"; total: number; groceryId: string; quantity: number };

const CheckoutForm: FC<Props> = (props) => {
  const t = useTranslations("Cart");
  const locale = useLocale();
  const [isDelivery, setIsDelivery] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (props.total < MIN_ORDER_AMOUNT) return toast.warning(t("min-order"));

    const form = new FormData(event.currentTarget);
    const customerInfo = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      deliveryAddress: String(form.get("address") ?? ""),
      isDelivery,
    };

    setLoading(true);

    try {
      // api'a satın alım oturumu oluşturmak için istek at
      const { url } =
        props.mode === "cart"
          ? await checkoutBasket(customerInfo, locale)
          : await checkoutSingleItem(
              props.groceryId,
              props.quantity,
              customerInfo,
              locale,
            );

      // ödeme sayfasına yönlendir
      window.location.href = url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("error"));
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        name="name"
        required
        minLength={2}
        maxLength={80}
        placeholder={t("full-name")}
        className="w-full border border-zinc-300 rounded-md px-3 py-2 outline-none focus:border-zinc-800"
      />

      <input
        name="phone"
        type="tel"
        required
        minLength={2}
        maxLength={80}
        placeholder={t("phone")}
        className="w-full border border-zinc-300 rounded-md px-3 py-2 outline-none focus:border-zinc-800"
      />

      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={isDelivery}
            onChange={() => setIsDelivery(true)}
          />
          {t("delivery-option")}
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={!isDelivery}
            onChange={() => setIsDelivery(false)}
          />
          {t("pickup-option")}
        </label>
      </div>

      {isDelivery && (
        <textarea
          name="address"
          required
          minLength={5}
          maxLength={300}
          rows={3}
          placeholder={t("address")}
          className="w-full border border-zinc-300 rounded-md px-3 py-2 outline-none focus:border-zinc-800"
        />
      )}

      <button
        type="submit"
        className="flex items-center cursor-pointer justify-center gap-2 w-full bg-green-600 text-white px-4 h-10 rounded-md hover:bg-green-700"
      >
        <TbShoppingCartCheck />
        {loading
          ? t("redirecting")
          : `${t("checkout")} (${formatPrice(props.total)})`}
      </button>
    </form>
  );
};

export default CheckoutForm;
