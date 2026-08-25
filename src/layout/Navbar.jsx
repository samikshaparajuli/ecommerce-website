import { Link, useNavigate } from "react-router-dom"
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
      setSearchTerm("")
      setMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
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
          <Link to="/" className="text-sm font-medium hover:text-gray-500">
            Home
          </Link>

          <Link to="/shop" className="text-sm font-medium hover:text-gray-500">
            Shop
          </Link>

          <Link
            to="/category/men"
            className="text-sm font-medium hover:text-gray-500"
          >
            Men
          </Link>

          <Link
            to="/category/women"
            className="text-sm font-medium hover:text-gray-500"
          >
            Women
          </Link>

          <Link
            to="/category/shoes"
            className="text-sm font-medium hover:text-gray-500"
          >
            Shoes
          </Link>
        </div>

        {/* Desktop Search + Icons */}
        <div className="hidden items-center gap-5 md:flex">

          <form
            onSubmit={handleSearch}
            className="flex items-center border-b border-gray-300"
          >
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-32 px-1 py-1 text-sm outline-none lg:w-40"
            />

            <button type="submit" aria-label="Search">
              <Search size={19} />
            </button>
          </form>

          {/* Account */}
          <Link
            to="/login"
            aria-label="Account"
            className="transition hover:text-gray-500"
          >
            <User size={20} />
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="transition hover:text-gray-500"
          >
            <Heart size={20} />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="transition hover:text-gray-500"
          >
            <ShoppingBag size={20} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t bg-white px-4 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/shop" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>

            <Link
              to="/category/men"
              onClick={() => setMenuOpen(false)}
            >
              Men
            </Link>

            <Link
              to="/category/women"
              onClick={() => setMenuOpen(false)}
            >
              Women
            </Link>

            <Link
              to="/category/shoes"
              onClick={() => setMenuOpen(false)}
            >
              Shoes
            </Link>

            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              className="flex items-center border-b border-gray-300 py-2"
            >
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 outline-none"
              />

              <button type="submit" aria-label="Search">
                <Search size={20} />
              </button>
            </form>

            {/* Mobile Icons */}
            <div className="flex gap-5 border-t pt-5">

              <Link
                to="/login"
                aria-label="Account"
                onClick={() => setMenuOpen(false)}
              >
                <User size={20} />
              </Link>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                onClick={() => setMenuOpen(false)}
              >
                <Heart size={20} />
              </Link>

              <Link
                to="/cart"
                aria-label="Shopping cart"
                onClick={() => setMenuOpen(false)}
              >
                <ShoppingBag size={20} />
              </Link>

            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar