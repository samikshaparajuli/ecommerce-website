import { Link } from "react-router-dom"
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

          <Link to="/category/men" className="text-sm font-medium hover:text-gray-500">
            Men
          </Link>

          <Link to="/category/women" className="text-sm font-medium hover:text-gray-500">
            Women
          </Link>

          <Link to="/category/shoes" className="text-sm font-medium hover:text-gray-500">
            Shoes
          </Link>
        </div>

        {/* Desktop Icons */}
        <div className="hidden items-center gap-5 md:flex">
          <Link to="/search">
            <Search size={20} />
          </Link>

          <Link to="/login">
            <User size={20} />
          </Link>

          <Link to="/wishlist">
            <Heart size={20} />
          </Link>

          <Link to="/cart">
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
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
            >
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

            <div className="flex gap-5 border-t pt-5">
              <Link to="/search">
                <Search size={20} />
              </Link>

              <Link to="/login">
                <User size={20} />
              </Link>

              <Link to="/wishlist">
                <Heart size={20} />
              </Link>

              <Link to="/cart">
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