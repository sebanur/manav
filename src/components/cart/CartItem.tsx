import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import type { BasketItem } from "@/types";
import { formatPrice } from "./../../lib/format";
import ItemActions from "./ItemActions";

interface Props {
  item: BasketItem;
}

const CartItem: FC<Props> = ({ item }) => {
  const { grocery } = item;

  return (
    <div className="flex items-center p-4 gap-5">
      {grocery.photo && (
        <div className="overflow-hidden">
          <Image
            src={grocery.photo}
            alt={grocery.name}
            width={100}
            height={100}
            className="rounded-lg"
          />
        </div>
      )}

      <div className="flex-1">
        <Link href={`/grocery/${grocery._id}`}>
          <h3 className="text-lg font-semibold text-green-600 hover:text-green-700">
            {grocery.name}
          </h3>
        </Link>

        <p className="text-gray-600 text-sm">{grocery.unit}</p>
        <p className="text-green-600 font-semibold">
          {formatPrice(grocery.price)}
        </p>
      </div>

      <ItemActions item={item} />
    </div>
  );
};

export default CartItem;
