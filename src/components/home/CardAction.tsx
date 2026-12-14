"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { type FC, useState } from "react";
import { TbLoader2, TbPlus } from "react-icons/tb";
import { toast } from "react-toastify";
import { addToBasket } from "@/service/basket-service";

interface Props {
  productId: string;
  stock: number;
}

const CardAction: FC<Props> = ({ productId, stock }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const t = useTranslations("Cart");

  const handleBasket = () => {
    if (stock === 0) return;
    setLoading(true);

    addToBasket(productId, 1)
      .then(() => {
        toast.success(t("added"));
        router.refresh();
      })
      .catch(() => toast.error(t("action-failed")))
      .finally(() => setLoading(false));
  };

  return (
    <button
      type="button"
      onClick={handleBasket}
      disabled={loading || stock === 0}
      className="flex items-center gap-1.5 bg-green-500 text-white text-sm font-semibold shadow-md rounded-full hover:bg-green-600 hover:shadow-md px-3 py-2"
    >
      {loading ? <TbLoader2 className="animate-spin" /> : <TbPlus />}
      {t("add-to-cart")}
    </button>
  );
};

export default CardAction;
