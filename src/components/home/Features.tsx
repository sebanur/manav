/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
import { getTranslations } from "next-intl/server";
import type { FC } from "react";
import { TbCash, TbLeaf, TbShieldCheck, TbTruckDelivery } from "react-icons/tb";

const Features: FC = async () => {
  const t = await getTranslations("Features");

  const featureList = [
    {
      icon: <TbTruckDelivery />,
      title: t("delivery-title"),
      description: t("delivery-description"),
      color: "bg-blue-100",
    },
    {
      icon: <TbLeaf />,
      title: t("organic-title"),
      description: t("organic-description"),
      color: "bg-green-100",
    },
    {
      icon: <TbCash />,
      title: t("price-title"),
      description: t("price-description"),
      color: "bg-yellow-100",
    },
    {
      icon: <TbShieldCheck />,
      title: t("security-title"),
      description: t("security-description"),
      color: "bg-red-100",
    },
  ];

  return (
    <div className="my-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {featureList.map((feature, index) => (
        <div
          key={index}
          className={`flex items-center gap-4 p-4 rounded-lg ${feature.color}`}
        >
          {feature.icon}

          <div>
            <h3 className="font-semibold">{feature.title}</h3>
            <h3 className="text-zinc-800">{feature.description}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Features;
