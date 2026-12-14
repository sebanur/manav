import { getTranslations } from "next-intl/server";
import type { FC } from "react";
import { TbCircleX } from "react-icons/tb";
import { Link } from "@/i18n/navigation";

const CancelPage: FC = async () => {
  const t = await getTranslations("Cancel");

  return (
    <div className="h-[80vh]">
      <div className="h-2/5 bg-red-500 text-white grid place-items-center">
        <div className="flex flex-col items-center gap-10">
          <TbCircleX className="text-[100px]" />
          <p className="text-4xl font-semibold">{t("title")}</p>
        </div>
      </div>

      <div className="h-3/5 p-10 text-black flex flex-col justify-center text-center">
        <p className="text-lg">{t("desc")}</p>

        <p className="mt-4 mb-10 text-zinc-700">{t("retry-later")}</p>

        <div className="text-center my-5 flex gap-5 justify-center">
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

export default CancelPage;
