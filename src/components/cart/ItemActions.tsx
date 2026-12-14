"use client";
import { type FC, useState } from "react";
import { TbMinus, TbPlus, TbTrash } from "react-icons/tb";
import { toast } from "react-toastify";
import { useTranslations } from "use-intl";
import { useRouter } from "@/i18n/navigation";
import { removeFromBasket, updateQuantity } from "@/service/basket-service";
import type { BasketItem } from "@/types";

interface Props {
  item: BasketItem;
}
const ItemActions: FC<Props> = ({ item }) => {
  const t = useTranslations("Cart");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const run = async (action: () => Promise<unknown>) => {
    setLoading(true);

    try {
      await action();
      router.refresh();
    } catch (error) {
      toast.error(t("action-failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center">
      <div className="flex items-center border border-gray-200 rounded-md mr-4">
        <button
          type="button"
          aria-label={t("decrease")}
          className="counter-button"
          disabled={loading || item.quantity === 1}
          onClick={() =>
            run(() => updateQuantity(item.grocery._id, item.quantity - 1))
          }
        >
          <TbMinus />
        </button>

        <span className="px-3 py-1 border-x border-gray-300 text-center min-w-9">
          {item.quantity}
        </span>

        <button
          type="button"
          aria-label={t("increase")}
          className="counter-button"
          disabled={loading || item.quantity === item.grocery.stock}
          onClick={() =>
            run(() => updateQuantity(item.grocery._id, item.quantity + 1))
          }
        >
          <TbPlus />
        </button>
      </div>

      <button
        type="button"
        disabled={loading}
        className="text-red-600 hover:text-red-700"
        onClick={() => run(() => removeFromBasket(item.grocery._id))}
      >
        <TbTrash />
      </button>
    </div>
  );
};

export default ItemActions;
