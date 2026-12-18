import { Link } from "react-router-dom"
import { CheckCircle } from "lucide-react"

const OrderConfirmation = () => {
  const order = JSON.parse(localStorage.getItem("lastOrder"))

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">
          No order found
        </h1>

        <p className="mt-3 text-gray-500">
          We couldn't find your recent order.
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
    <main className="mx-auto max-w-3xl px-4 py-16">
      <div className="text-center">
        <CheckCircle
          size={64}
          className="mx-auto"
        />

        <h1 className="mt-6 text-3xl font-bold">
          Order Confirmed!
        </h1>

        <p className="mt-3 text-gray-500">
          Thank you for your purchase. Your order has been
          successfully placed.
        </p>
      </div>

      <div className="mt-12 border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">
          Order Details
        </h2>

        <div className="mt-6 space-y-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border-b pb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-16 object-cover"
              />

              <div className="flex-1">
                <h3 className="font-medium">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="font-semibold">
                Rs. {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between text-lg font-bold">
          <span>Total</span>

          <span>
            Rs. {Number(order.total || 0).toFixed(2)}
          </span>
        </div>
      </div>

      <div className="mt-6 border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">
          Delivery Information
        </h2>

        {/* <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p>
            <strong>Name:</strong> {order.customer.name}
          </p>

          <p>
            <strong>Email:</strong> {order.customer.email}
          </p>

          <p>
            <strong>Phone:</strong> {order.customer.phone}
          </p>

          <p>
            <strong>Address:</strong> {order.customer.address}
          </p>

          <p>
            <strong>City:</strong> {order.customer.city}
          </p>

          <p>
            <strong>Payment:</strong> {order.customer.payment}
          </p>
        </div> */}
        <div className="mt-4 space-y-2 text-sm text-gray-600">
      {[
       ["Name", order.customer.name],
       ["Email", order.customer.email],
       ["Phone", order.customer.phone],
       ["Address", order.customer.address],
       ["City", order.customer.city],
       ["Payment", order.customer.payment],
        ].map(([label, value]) => (
       <p key={label}>
       <strong>{label}:</strong> {value}
      </p>
     ))}
  </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/shop"
          className="inline-block bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  )
}

export default OrderConfirmation

