import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="mt-20 bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold tracking-widest">
            NOVAWEAR
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
            Modern fashion designed for everyday confidence,
            comfort, and style.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="mb-4 font-semibold">Shop</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/shop" className="hover:text-white">
              All Products
            </Link>

            <Link to="/category/men" className="hover:text-white">
              Men
            </Link>

            <Link to="/category/women" className="hover:text-white">
              Women
            </Link>

            <Link to="/category/shoes" className="hover:text-white">
              Shoes
            </Link>
          </div>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="mb-4 font-semibold">Customer Service</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/orders" className="hover:text-white">
              Orders
            </Link>

            <Link to="/wishlist" className="hover:text-white">
              Wishlist
            </Link>

            <Link to="/login" className="hover:text-white">
              My Account
            </Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 font-semibold">
            Stay Updated
          </h3>

          <p className="mb-4 text-sm text-gray-400">
            Subscribe for new arrivals and special offers.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 bg-white px-3 py-3 text-sm text-black outline-none"
            />

            <button className="bg-gray-800 px-4 text-sm font-medium hover:bg-gray-700">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 px-4 py-6 text-center text-sm text-gray-500">
        © 2026 NOVAWEAR. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer