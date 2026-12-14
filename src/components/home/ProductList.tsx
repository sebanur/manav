import { getLocale, getTranslations } from "next-intl/server";
import type { FC } from "react";
import { resolveLocale } from "@/lib/localized";
import { getGroceries } from "@/service/server-api";
import type { Product } from "@/types";
import ProductCard from "./ProductCard";

interface Props {
  query?: string;
}

const ProductList: FC<Props> = async ({ query }) => {
  const t = await getTranslations("Home");
  const tc = await getTranslations("Category");
  const groceries = await getGroceries({
    query,
    locale: resolveLocale(await getLocale()),
  });

  if (groceries.length === 0) {
    return <p className="text-center text-gray-600 my-20">{t("no-results")}</p>;
  }

  // ürünlerini kategorilerine göre dizilere ayır
  const groupedProducts = groceries.reduce<Record<string, Product[]>>(
    (obj, grocery) => {
      const category = grocery.category;

      if (!obj[category]) {
        obj[category] = [];
      }

      obj[category].push(grocery);

      return obj;
    },
    {},
  );

  console.log(groupedProducts);

  return (
    <div>
      {/* Kategori çiprleri */}
      <nav className="flex gap-2 overflow-x-auto pb-2 mb-8">
        {Object.keys(groupedProducts).map((category) => (
          <a
            key={category}
            href={`#category-${category}`}
            className="whitespace-nowrap border border-gray-300 rounded-full px-4 py-1.5 text-sm text-gray-700 hover:border-green-600 hover:text-green-700 hover:bg-green-50"
          >
            {tc(category)}
          </a>
        ))}
      </nav>

      <div className="space-y-10">
        {Object.entries(groupedProducts).map(([category, products]) => (
          <div
            key={category}
            id={`category-${category}`}
            className="scroll-mt-40"
          >
            <h2 className="text-2xl font-bold mb-5">{tc(category)}</h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
