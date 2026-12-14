"use client";
import { useTranslations } from "next-intl";
import { type FC, useState } from "react";
import { TbMinus, TbPlus, TbShoppingCart } from "react-icons/tb";
import { toast } from "react-toastify";
import { useRouter } from "@/i18n/navigation";
import { formatPrice } from "@/lib/format";
import { MIN_ORDER_AMOUNT } from "@/lib/validation";
import { addToBasket } from "@/service/basket-service";
import type { Product } from "@/types";
import CheckoutForm from "../cart/CheckoutForm";

interface Props {
  product: Product;
}

const OrderButtons: FC<Props> = ({ product }) => {
  const t = useTranslations("Product");
  const tc = useTranslations("Cart");
  const router = useRouter();
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [showCheckout, setShowCheckout] = useState<boolean>(false);

  // sepete ekle
  const handleBasket = () => {
    if (quantity < 1 || quantity > product.stock) return;

    setLoading(true);

    addToBasket(product._id, quantity)
      .then(() => {
        router.refresh();
        setQuantity(1);
        toast.success(
          t("added", { quantity, unit: product.unit, name: product.name }),
        );
      })
      .catch(() => toast.error(tc("action-failed")))
      .finally(() => setLoading(false));
  };

  // sipariş toplam fiyatı
  const total = quantity * product.price;

  // hemen satın al: müşteri bilgilerini alma formunu aç
  const handleBuyNow = () => {
    if (quantity < 1 || quantity > product.stock) return;

    if (total < MIN_ORDER_AMOUNT) return toast.warning(tc("min-order"));

    setShowCheckout((prev) => !prev);
  };

  return (
    <div>
      {/* Miktar Seçimi */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            type="button"
            aria-label={tc("decrease")}
            className="counter-button"
            disabled={quantity === 1 || loading}
            onClick={() => setQuantity(quantity - 1)}
          >
            <TbMinus />
          </button>

          <span className="px-3 py-2 border-x border-gray-300 min-w-10 text-center">
            {quantity}
          </span>

          <button
            type="button"
            aria-label={tc("increase")}
            className="counter-button"
            disabled={quantity >= product.stock || loading}
            onClick={() => setQuantity(quantity + 1)}
          >
            <TbPlus />
          </button>
        </div>
      </div>

      {/* Butonlar */}
      <div className="flex items-center gap-3 mt-4">
        <button type="button" className="order-button" onClick={handleBasket}>
          <TbShoppingCart />
          {t("add")}
        </button>
        <button
          type="button"
          className="order-button bg-green-600 text-white hover:bg-green-700"
          onClick={handleBuyNow}
        >
          {t("buy")}
        </button>
      </div>

      {showCheckout && (
        <div className="mt-6 border border-zinc-200 rounded-lg p-4">
          <p className="mb-3 text-sm text-gray-600">
            {quantity} {product.unit} {product.name} - {formatPrice(total)}
          </p>

          <CheckoutForm
            mode="single"
            total={total}
            groceryId={product._id}
            quantity={quantity}
          />
        </div>
      )}
    </div>
  );
};

export default OrderButtons;
