import Image from "next/image";
import { notFound } from "next/navigation";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

function getValidImage(src?: string) {
  if (!src) return "/placeholder.png";
  if (src.startsWith("http")) return src;
  return "/placeholder.png";
}

export default async function ProductDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-neutral-800">
          <Image
            src={getValidImage(product.thumbnail)}
            alt={product.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div>
          <h1 className="mb-4 text-3xl font-bold tracking-tight">
            {product.title}
          </h1>

          <p className="mb-6 text-sm text-black/60 dark:text-white/60">
            {product.description}
          </p>

          <p className="mb-6 text-2xl font-semibold">
            ${product.price.toFixed(2)}
          </p>

          <button
            type="button"
            className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/90 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
