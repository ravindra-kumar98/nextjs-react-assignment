interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch(
    "https://api.escuelajs.co/api/v1/products",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  if (!products || products.length === 0) {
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
          <div
            key={product.id}
            className="rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-3 aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-neutral-800">
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <h2 className="mb-1 line-clamp-2 text-sm font-medium">
              {product.title}
            </h2>

            <p className="text-sm font-semibold">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
