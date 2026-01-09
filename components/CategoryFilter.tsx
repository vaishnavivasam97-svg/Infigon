import { Product } from "@/types/product";

interface Props {
  products: Product[];
  value: string;
  onChange: (value: string) => void;
}

export default function CategoryFilter({
  products,
  value,
  onChange,
}: Props) {
  const categories = Array.from(
    new Set(products.map((p) => p.category))
  );

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border px-4 py-2 rounded w-full md:w-1/4"
    >
      <option value="all">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}
