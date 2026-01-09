import Link from "next/link";
import { Product } from "@/types/product";
import FavoriteButton from "@/components/FavoriteButton";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-black">
      <Link href={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain mb-4 cursor-pointer"
        />

        <div className="flex justify-between items-start">
          <h2 className="font-semibold text-sm line-clamp-2 w-4/5">
            {product.title}
          </h2>
          <FavoriteButton productId={product.id} />
        </div>

        <p className="text-xs text-gray-400 mt-1">
          {product.category}
        </p>

        <p className="font-bold mt-2">
          ₹ {product.price}
        </p>
      </Link>
    </div>
  );
}
