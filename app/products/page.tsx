import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.products;
}

function getValidImage(src?: string) {
  if (!src) return "/placeholder.png";
  return src;
}

export default async function ProductsPage() {
  const products = await getProducts();

  if (!products.length) {
    return (
      <div className="p-6 text-center text-sm text-black/60 dark:text-white/60">
        No products available.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-2xl font-semibold">All Products</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="block rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-neutral-800">
              <Image
                src={getValidImage(product.thumbnail)}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>

            <h2 className="mb-1 line-clamp-2 text-sm font-medium">
              {product.title}
            </h2>

            <p className="text-sm font-semibold">${product.price.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
