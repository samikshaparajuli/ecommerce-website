import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Checkout = () => {
  const navigate = useNavigate()

  const [cart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  )

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  })

  // Coupon
  const [couponCode, setCouponCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [couponMessage, setCouponMessage] = useState("")

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const discountAmount = subtotal * (discount / 100)
  const total = subtotal - discountAmount

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Apply coupon
  const handleCoupon = () => {
    const code = couponCode.trim().toUpperCase()

    if (code === "NOVA10") {
      setDiscount(10)
      setCouponMessage("Coupon applied! You saved 10%.")
    } else {
      setDiscount(0)
      setCouponMessage("Invalid coupon code.")
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      return
    }

    const order = {
      id: `ORD-${Date.now()}`,
      customer: formData,
      items: cart,
      subtotal: subtotal,
      discount: discountAmount,
      coupon: discount > 0 ? couponCode.toUpperCase() : null,
      total: total,
      status: "Confirmed",
    }

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || []

    existingOrders.push(order)

    localStorage.setItem(
      "orders",
      JSON.stringify(existingOrders)
    )

    localStorage.setItem(
      "lastOrder",
      JSON.stringify(order)
    )

    localStorage.removeItem("cart")

    navigate("/order-confirmation")
  }

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">
          Your cart is empty
        </h1>

        <p className="mt-3 text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-block bg-black px-6 py-3 text-sm font-semibold text-white"
        >
          Continue Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Checkout
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Complete Your Order
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

        {/* Customer Information */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <section>
            <h2 className="text-xl font-semibold">
              Customer Information
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">

              <div>
                <label className="text-sm font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Phone
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  placeholder="98XXXXXXXX"
                />
              </div>

            </div>
          </section>

          {/* Delivery Address */}
          <section>
            <h2 className="text-xl font-semibold">
              Delivery Address
            </h2>

            <div className="mt-5 space-y-5">

              <div>
                <label className="text-sm font-medium">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="mt-2 w-full resize-none border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  placeholder="Enter your delivery address"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  placeholder="Enter your city"
                />
              </div>

            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-xl font-semibold">
              Payment Method
            </h2>

            <div className="mt-5 space-y-3">

              <label className="flex cursor-pointer items-center gap-3 border border-gray-300 p-4">
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={
                    formData.payment === "Cash on Delivery"
                  }
                  onChange={handleChange}
                />

                <span className="text-sm">
                  Cash on Delivery
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 border border-gray-300 p-4">
                <input
                  type="radio"
                  name="payment"
                  value="Card Payment"
                  checked={
                    formData.payment === "Card Payment"
                  }
                  onChange={handleChange}
                />

                <span className="text-sm">
                  Card Payment
                </span>
              </label>

            </div>
          </section>

          <button
            type="submit"
            className="w-full bg-black py-4 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Place Order
          </button>
        </form>

        {/* Order Summary */}
        <aside className="h-fit border border-gray-200 p-6">
          <h2 className="text-xl font-semibold">
            Order Summary
          </h2>

          <div className="mt-6 space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-16 object-cover"
                />

                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    Rs. {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="my-6 border-t pt-6">
            <h3 className="text-sm font-semibold">
              Have a coupon?
            </h3>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="min-w-0 flex-1 border border-gray-300 px-3 py-2 text-sm uppercase outline-none focus:border-black"
              />

              <button
                type="button"
                onClick={handleCoupon}
                className="bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Apply
              </button>
            </div>

            {couponMessage && (
              <p
                className={`mt-2 text-xs ${
                  discount > 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {couponMessage}
              </p>
            )}

            <p className="mt-2 text-xs text-gray-400">
              Try code: NOVA10
            </p>
          </div>

          <div className="my-6 border-t" />

          {/* Subtotal */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">
              Subtotal
            </span>

            <span>
              Rs. {subtotal.toFixed(2)}
            </span>
          </div>

          {/* Discount */}
          {discount > 0 && (
            <div className="mt-3 flex justify-between text-sm">
              <span className="text-gray-500">
                Discount ({discount}%)
              </span>

              <span className="text-green-600">
                - Rs. {discountAmount.toFixed(2)}
              </span>
            </div>
          )}

          {/* Shipping */}
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">
              Shipping
            </span>

            <span>
              Free
            </span>
          </div>

          <div className="my-6 border-t" />

          {/* Total */}
          <div className="flex justify-between">
            <span className="font-semibold">
              Total
            </span>

            <span className="text-xl font-bold">
              Rs. {total.toFixed(2)}
            </span>
          </div>
        </aside>

      </div>
    </main>
  )
}

export default Checkout