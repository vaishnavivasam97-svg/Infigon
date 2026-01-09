import { getProductById } from "@/lib/api";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;   // ✅ FIX
  const product = await getProductById(id);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="h-80 mx-auto object-contain"
      />

      <h1 className="text-2xl font-bold mt-6">
        {product.title}
      </h1>

      <p className="text-gray-400 mt-4">
        {product.description}
      </p>

      <p className="text-xl font-semibold mt-4">
        ₹ {product.price}
      </p>

      <span className="inline-block mt-3 bg-gray-200 px-3 py-1 rounded text-sm text-black">
        {product.category}
      </span>
    </div>
  );
}
