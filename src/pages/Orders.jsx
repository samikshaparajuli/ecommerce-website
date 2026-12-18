import { Link } from "react-router-dom"

const Orders = () => {
  const savedOrders = localStorage.getItem("orders")

  console.log("SAVED ORDERS:", savedOrders)

  const orders = savedOrders ? JSON.parse(savedOrders) : []

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          My Orders
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center border border-gray-200 text-center">
          <h2 className="text-xl font-semibold">
            No orders yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <section
              key={order.id}
              className="border border-gray-200 p-6"
            >
              <div className="flex flex-col justify-between gap-4 border-b pb-5 md:flex-row">
                <div>
                  <p className="text-sm text-gray-500">
                    Order ID
                  </p>

                  <p className="mt-1 font-semibold">
                    {order.id || "Order ID unavailable"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Status
                  </p>

                  <span className="mt-1 inline-block bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {order.status || "Confirmed"}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="font-semibold">
                  Order Items
                </h2>

                <div className="mt-4 space-y-4">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 border-b pb-4"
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

                          <p className="mt-1 text-sm font-semibold">
                            Rs.{" "}
                            {(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">
                      No items found in this order.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t pt-5">
                <div className="flex justify-between">
                  <span className="font-semibold">
                    Total
                  </span>

                  <span className="text-xl font-bold">
                    Rs. {Number(order.total || 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  )
}

export default Orders