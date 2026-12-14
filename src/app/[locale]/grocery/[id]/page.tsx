import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import type { FC } from "react";
import { TbArrowLeft } from "react-icons/tb";
import ProductDetails from "@/components/detail/ProductDetails";
import ProductInfo from "@/components/detail/ProductInfo";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/lib/localized";
import { getGroceryById } from "@/service/server-api";

interface Props {
  params: Promise<{ id: string }>;
}

const GroceryPage: FC<Props> = async ({ params }) => {
  const { id } = await params;
  const grocery = await getGroceryById(id, resolveLocale(await getLocale()));
  const t = await getTranslations("Product");

  if (!grocery) notFound();

  return (
    <div className="page">
      <div>
        <Link
          href="/"
          className="flex items-center gap-2 text-green-600 hover:underline"
        >
          <TbArrowLeft />
          {t("back-home")}
        </Link>
      </div>

      <div className="mt-10">
        <ProductDetails product={grocery} />
        <ProductInfo product={grocery} />
      </div>
    </div>
  );
};

export default GroceryPage;
