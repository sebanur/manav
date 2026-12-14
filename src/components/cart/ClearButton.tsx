"use client";

import { useTranslations } from "next-intl";
import { type FC, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "@/i18n/navigation";
import { clearBasket } from "@/service/basket-service";

const ClearButton: FC = () => {
  const t = useTranslations("Cart");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleClear = async () => {
    setLoading(true);

    try {
      await clearBasket();
      router.refresh();
      toast.success(t("cleared"));
    } catch (err) {
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleClear}
      className="hover:text-green-700"
    >
      {t("clear")}
    </button>
  );
};

export default ClearButton;
