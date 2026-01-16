import Image from "next/image";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) {
    return {
      title: "Product Not Found",
    };
  }

  const product = await res.json();

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [
        {
          url: product.thumbnail,
        },
      ],
    },
  };
}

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
  return src;
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-neutral-800">
          <Image
            src={getValidImage(product.thumbnail)}
            alt={product.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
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
