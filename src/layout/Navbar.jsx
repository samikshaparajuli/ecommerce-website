import { Link, useNavigate } from "react-router-dom"
import {
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"
import SearchBar from "../components/ui/SearchBar"
import DarkModeToggle from "../components/ui/DarkModeToggle"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    if (searchTerm.trim()) {
      navigate(
        `/search?q=${encodeURIComponent(searchTerm.trim())}`
      )

      setSearchTerm("")
      setMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white text-black dark:border-gray-700 dark:bg-gray-900 dark:text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-widest"
        >
          NOVAWEAR
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm font-medium transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-sm font-medium transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            Shop
          </Link>

          <Link
            to="/category/men"
            className="text-sm font-medium transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            Men
          </Link>

          <Link
            to="/category/women"
            className="text-sm font-medium transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            Women
          </Link>

          <Link
            to="/category/shoes"
            className="text-sm font-medium transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            Shoes
          </Link>
        </div>

        {/* Desktop Search + Icons */}
        <div className="hidden items-center gap-5 md:flex">

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSubmit={handleSearch}
          />

          {/* Account */}
          <Link
            to="/login"
            aria-label="Account"
            className="transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            <User size={20} />
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            <Heart size={20} />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="transition hover:text-gray-500 dark:hover:text-gray-300"
          >
            <ShoppingBag size={20} />
          </Link>

          {/* Dark Mode */}
          <DarkModeToggle />

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="transition hover:text-gray-500 dark:hover:text-gray-300 md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-5 text-black dark:border-gray-700 dark:bg-gray-900 dark:text-white md:hidden">

          <div className="flex flex-col gap-5">

            {/* Mobile Navigation Links */}
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
            >
              Home
            </Link>

            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
            >
              Shop
            </Link>

            <Link
              to="/category/men"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
            >
              Men
            </Link>

            <Link
              to="/category/women"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
            >
              Women
            </Link>

            <Link
              to="/category/shoes"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-gray-500 dark:hover:text-gray-300"
            >
              Shoes
            </Link>

            {/* Mobile Search */}
            <div className="border-t border-gray-200 py-3 dark:border-gray-700">
              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onSubmit={handleSearch}
              />
            </div>

            {/* Mobile Icons */}
            <div className="flex items-center gap-5 border-t border-gray-200 pt-5 dark:border-gray-700">

              <Link
                to="/login"
                aria-label="Account"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-gray-500 dark:hover:text-gray-300"
              >
                <User size={20} />
              </Link>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Heart size={20} />
              </Link>

              <Link
                to="/cart"
                aria-label="Shopping cart"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-gray-500 dark:hover:text-gray-300"
              >
                <ShoppingBag size={20} />
              </Link>

              <DarkModeToggle />

            </div>

          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar