import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
          Error 404
        </p>
        <h1 className="mt-4 text-6xl font-bold tracking-tight sm:text-7xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-6 max-w-md text-gray-500">
          Sorry, the page you're looking for doesn't exist or may have
          been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="border border-black px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
               Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  )
}

export default NotFound