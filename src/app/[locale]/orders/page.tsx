import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { FC } from "react";
import { TbBuildingStore, TbPhone, TbTruck } from "react-icons/tb";
import { Link } from "@/i18n/navigation";
import { formatPrice, roundMoney } from "@/lib/format";
import { resolveLocale } from "@/lib/localized";
import { getOrders } from "@/service/server-api";

const Orders: FC = async () => {
  const t = await getTranslations("Orders");
  const locale = resolveLocale(await getLocale());
  const orders = await getOrders(locale);

  if (orders.length === 0) {
    return (
      <div className="page my-20 text-center">
        <h1 className="text-2xl text-center mb-5">{t("not-found")}</h1>
        <Link
          href="/"
          className="border border-zinc-400 rounded-lg py-2 px-6 hover:underline"
        >
          {t("back-home")}
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="text-2xl font-bold mb-6">{t("title")}</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-gray-200 shadow-md overflow-hidden"
          >
            <div className="p-6">
              {/* Ürün Listesi */}
              <div className="space-y-4 mb-4">
                {order.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      {item.product?.photo && (
                        <div className="size-16 relative rounded-lg overflow-hidden border border-gray-200">
                          <Image
                            src={item.product?.photo}
                            alt={item.name}
                            width={64}
                            height={64}
                          />
                        </div>
                      )}

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {formatPrice(item.price)} x {item.quantity}{" "}
                          {item.product?.unit}
                        </p>
                      </div>
                    </div>

                    <p className="font-medium text-gray-800">
                      {formatPrice(roundMoney(item.quantity * item.price))}
                    </p>
                  </div>
                ))}
              </div>

              {/* Toplam */}
              <div className="flex justify-end items-center gap-2 py-4 border-b border-gray-200 pb-4">
                <span className="text-gray-600">{t("total")}</span>
                <h5 className="text-xl font-bold text-green-600">
                  {formatPrice(order.total_amount)}
                </h5>
              </div>

              {/* Müşteri Bilgileri */}
              <div className="grid md:grid-cols-2 gap-4 py-5 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <TbPhone className="text-green-600" />

                  <div>
                    <h5 className="text-sm text-gray-500">{t("customer")}</h5>
                    <p>{order.customer_name}</p>
                    <p className="text-sm text-gray-700">
                      {order.customer_phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {order.is_delivery ? (
                    <TbTruck className="text-green-500" />
                  ) : (
                    <TbBuildingStore className="text-green-600" />
                  )}

                  <div>
                    <h5 className="text-sm text-gray-500">
                      {order.is_delivery
                        ? t("delivery-address")
                        : t("store-pickup")}
                    </h5>
                    {order.is_delivery && (
                      <p className="text-sm text-gray-700">
                        {order.delivery_address}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
