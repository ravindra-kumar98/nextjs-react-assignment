"use client";

export default function CartPage() {
  // Temporary static cart data (will be replaced with Redux later)
  const cartItems = [
    {
      id: 1,
      title: "Modern Chair",
      price: 120,
      quantity: 1,
    },
    {
      id: 2,
      title: "Minimal Lamp",
      price: 80,
      quantity: 2,
    },
  ];

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-2xl font-semibold">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-sm text-black/60 dark:text-white/60">
          Your cart is empty.
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-4 shadow-sm"
              >
                <div>
                  <h2 className="text-sm font-medium">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-black/60 dark:text-white/60">
                    ${item.price} × {item.quantity}
                  </p>
                </div>

                <p className="text-sm font-semibold">
                  ${item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="rounded-xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">
              Order Summary
            </h2>

            <div className="flex justify-between text-sm">
              <span>Total</span>
              <span className="font-semibold">${totalAmount}</span>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black/90 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
