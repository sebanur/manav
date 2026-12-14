import Image from "next/image";
import type { FC } from "react";
import { TbWeight } from "react-icons/tb";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/types";
import { formatPrice } from "./../../lib/format";
import CardAction from "./CardAction";
import OrganicBadge from "./OrganicBadge";

interface Props {
  product: Product;
}

const ProductCard: FC<Props> = ({ product }) => {
  return (
    <div className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden bg-white">
      <Link
        href={`/grocery/${product._id}`}
        className="relative block aspect-square w-full overflow-hidden bg-gray-50"
      >
        {product.photo && (
          <Image
            src={product.photo}
            alt={product.name}
            className="object-cover"
            fill
          />
        )}
        <OrganicBadge isOrganic={product.isOrganic} />
      </Link>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{product.name}</h2>
            <h2 className="text-sm text-gray-600">{product.origin}</h2>
          </div>

          <p className="flex items-center gap-1 text-xs bg-gray-200 px-2 py-1 rounded">
            <TbWeight />
            {product.unit}
          </p>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 h-10 mb-3">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-2">
          <p className="text-green-700 font-bold text-2xl">
            {formatPrice(product.price)}
          </p>

          <CardAction productId={product._id} stock={product.stock} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
