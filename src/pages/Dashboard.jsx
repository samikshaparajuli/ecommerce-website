import { Link, useNavigate } from "react-router-dom"

const Dashboard = () => {
  const navigate = useNavigate()

  const user = 
    JSON.parse(localStorage.getItem("user")) || {}

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    navigate("/login")
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Welcome, {user.name || "Customer"}
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile */}
        <section className="border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">
            Profile
          </h2>

          <div className="mt-5 space-y-3 text-sm">
            <p>
              <span className="text-gray-500">Name:</span>{" "}
              {user.name || "Not available"}
            </p>

            <p>
              <span className="text-gray-500">Email:</span>{" "}
              {user.email || "Not available"}
            </p>
          </div>
        </section>

        {/* Orders */}
        <section className="border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">
            Orders
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            View your previous orders and order status.
          </p>

          <Link
            to="/orders"
            className="mt-5 inline-block bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            View Orders
          </Link>
        </section>

        {/* Wishlist */}
        <section className="border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">
            Wishlist
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            View products you have saved.
          </p>

          <Link
            to="/wishlist"
            className="mt-5 inline-block border border-black px-5 py-3 text-sm font-semibold hover:bg-black hover:text-white"
          >
            View Wishlist
          </Link>
        </section>
      </div>

      <div className="mt-10 border-t pt-8">
        <button
          onClick={handleLogout}
          className="text-sm font-semibold text-red-600 hover:underline"
        >
          Logout
        </button>
      </div>
    </main>
  )
}

export default Dashboard