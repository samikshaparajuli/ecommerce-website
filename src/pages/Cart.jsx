import { useState } from "react"
import { Link } from "react-router-dom"
import CartItem from "../components/ui/CartItem"

const Cart = () => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  )

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    )
  }

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    )

    updateCart(updatedCart)
  }

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0)

    updateCart(updatedCart)
  }

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    )

    updateCart(updatedCart)
  }

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Shopping Bag
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Your Cart
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center border border-gray-200 text-center">
          <h2 className="text-2xl font-semibold">
            Your cart is empty
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Looks like you haven't added anything
            to your cart yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_350px]">

          {/* Cart Items */}
          <div className="space-y-6">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit border border-gray-200 p-6">
            <h2 className="text-xl font-semibold">
              Order Summary
            </h2>

            <div className="mt-6 flex justify-between text-sm">
              <span className="text-gray-500">
                Subtotal
              </span>

              <span className="font-semibold">
                Rs. {subtotal.toFixed(2)}
              </span>
            </div>

            <div className="mt-3 flex justify-between text-sm">
              <span className="text-gray-500">
                Shipping
              </span>

              <span>
                Free
              </span>
            </div>

            <div className="my-6 border-t" />

            <div className="flex justify-between">
              <span className="font-semibold">
                Total
              </span>

              <span className="text-xl font-bold">
                Rs. {subtotal.toFixed(2)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 block w-full bg-black py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="mt-3 block w-full border border-gray-300 py-3 text-center text-sm font-semibold transition hover:bg-gray-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}

export default Cart