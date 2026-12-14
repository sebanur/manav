import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import type { FC } from "react";
import { TbCircleCheck } from "react-icons/tb";
import { formatPrice } from "@/lib/format";
import { resolveLocale } from "@/lib/localized";
import { getOrderBySession } from "@/service/server-api";

interface Props {
  searchParams: Promise<{ session_id: string }>;
}

const SuccessPage: FC<Props> = async ({ searchParams }) => {
  const t = await getTranslations("Success");
  const locale = resolveLocale(await getLocale());
  const { session_id } = await searchParams;

  // ödeme detaylarını al
  const order = await getOrderBySession(session_id, locale);

  console.log(order);

  return (
    <div className="min-h-[80vh]">
      <div className="h-2/5 bg-green-500 text-white grid place-items-center p-10">
        <div className="flex flex-col items-center gap-10">
          <TbCircleCheck className="text-[100px]" />
          <p className="text-4xl font-semibold">{t("title")}</p>
        </div>
      </div>

      <div className="p-10 text-black flex flex-col justify-center text-center">
        {order ? (
          <div>
            <ul>
              {order.items.map((item) => (
                <li
                  key={item.product?._id}
                  className="flex items-center justify-between py-2 px-5 border rounded-md border-zinc-300 shadow-lg mb-5"
                >
                  <div className="flex gap-2 items-center">
                    {item.product?.photo && (
                      <Image
                        src={item.product?.photo}
                        alt={item.name}
                        width={60}
                        height={60}
                      />
                    )}
                    <h5 className="font-semibold">{item.name}</h5>
                  </div>

                  <p className="text-green-700">
                    {formatPrice(item.price)} x {item.quantity}{" "}
                    {item.product?.unit}
                  </p>
                </li>
              ))}
            </ul>

            <p className="text-end my-5">
              {t("total-price")}: {formatPrice(order.total_amount)}
            </p>
          </div>
        ) : (
          <p className="text-center text-lg my-5">{t("processing")}</p>
        )}

        <div className="text-center flex gap-5 justify-center">
          <Link
            href="/orders"
            className="border shadow py-2 px-5 rounded-lg hover:shadow-lg hover:bg-gray-100"
          >
            {t("my-orders")}
          </Link>

          <Link
            href="/"
            className="border text-green-500 shadow py-2 px-5 rounded-lg hover:shadow-lg hover:bg-gray-100"
          >
            {t("home")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
