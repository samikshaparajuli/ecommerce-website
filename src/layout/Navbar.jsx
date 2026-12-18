// import { Link, useNavigate } from "react-router-dom"
// import {
//   Heart,
//   ShoppingBag,
//   User,
//   Menu,
//   X,
// } from "lucide-react"
// import { useEffect, useState } from "react"
// import SearchBar from "../components/ui/SearchBar"
// import DarkModeToggle from "../components/ui/DarkModeToggle"
// import Login from "../pages/Login"

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [loginOpen, setLoginOpen] = useState(false)
//   const [showNavbar, setShowNavbar] = useState(true)

//   const navigate = useNavigate()

//   // Hide navbar when scrolling down on mobile
//   useEffect(() => {
//     let lastScrollY = window.scrollY

//     const handleScroll = () => {
//       // Desktop: always show navbar
//       if (window.innerWidth >= 768) {
//         setShowNavbar(true)
//         return
//       }

//       const currentScrollY = window.scrollY

//       // Always show navbar at the top
//       if (currentScrollY <= 10) {
//         setShowNavbar(true)
//       }
//       // Scrolling down
//       else if (currentScrollY > lastScrollY) {
//         setShowNavbar(false)
//         setMenuOpen(false)
//       }
//       // Scrolling up
//       else if (currentScrollY < lastScrollY) {
//         setShowNavbar(true)
//       }

//       lastScrollY = currentScrollY
//     }

//     window.addEventListener("scroll", handleScroll)

//     return () => {
//       window.removeEventListener("scroll", handleScroll)
//     }
//   }, [])

//   const handleSearch = (e) => {
//     e.preventDefault()

//     if (searchTerm.trim()) {
//       navigate(
//         `/search?q=${encodeURIComponent(searchTerm.trim())}`
//       )

//       setSearchTerm("")
//       setMenuOpen(false)
//     }
//   }

//   return (
//     <>
//       <header
//         className={`sticky top-0 z-50 w-full border-b border-[#DDD4CA] bg-[#FAF8F5] text-[#24201D] transition-transform duration-300 dark:border-[#3A312B] dark:bg-[#1C1714] dark:text-[#F5F1EB] ${
//           showNavbar
//             ? "translate-y-0"
//             : "-translate-y-full"
//         }`}
//       >

//         <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-4 sm:px-4 lg:px-8">

//           {/* Logo */}
//           <Link
//             to="/"
//             className="shrink-0 text-lg font-bold tracking-widest transition hover:text-[#7A4B2A] sm:text-2xl dark:hover:text-[#C89B72]"
//           >
//             NOVAWEAR
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden items-center gap-8 md:flex">

//             <Link
//               to="/"
//               className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               Home
//             </Link>

//             <Link
//               to="/shop"
//               className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               Shop
//             </Link>

//             <Link
//               to="/category/men"
//               className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               Men
//             </Link>

//             <Link
//               to="/category/women"
//               className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               Women
//             </Link>

//             <Link
//               to="/category/shoes"
//               className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               Shoes
//             </Link>

//           </div>

//           {/* Desktop Search + Icons */}
//           <div className="hidden items-center gap-5 md:flex">

//             <SearchBar
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//               onSubmit={handleSearch}
//             />

//             {/* Account */}
//             <button
//               type="button"
//               onClick={() => setLoginOpen(true)}
//               aria-label="Account"
//               className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <User size={20} />
//             </button>

//             {/* Wishlist */}
//             <Link
//               to="/wishlist"
//               aria-label="Wishlist"
//               className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <Heart size={20} />
//             </Link>

//             {/* Cart */}
//             <Link
//               to="/cart"
//               aria-label="Shopping cart"
//               className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <ShoppingBag size={20} />
//             </Link>

//             <DarkModeToggle />

//           </div>

//           {/* Mobile Search + Icons + Hamburger */}
//           <div className="ml-auto flex items-center gap-2 md:hidden">

//             {/* Search */}
//             <SearchBar
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//               onSubmit={handleSearch}
//             />

//             {/* Account */}
//             <button
//               type="button"
//               onClick={() => setLoginOpen(true)}
//               aria-label="Account"
//               className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <User size={18} />
//             </button>

//             {/* Wishlist */}
//             <Link
//               to="/wishlist"
//               aria-label="Wishlist"
//               className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <Heart size={18} />
//             </Link>

//             {/* Cart */}
//             <Link
//               to="/cart"
//               aria-label="Shopping cart"
//               className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               <ShoppingBag size={18} />
//             </Link>

//             {/* Dark Mode */}
//             <div className="shrink-0">
//               <DarkModeToggle />
//             </div>

//             {/* Hamburger / Close */}
//             <button
//               type="button"
//               onClick={() => setMenuOpen(!menuOpen)}
//               aria-label={
//                 menuOpen ? "Close menu" : "Open menu"
//               }
//               className="shrink-0 p-1 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//             >
//               {menuOpen ? (
//                 <X size={23} />
//               ) : (
//                 <Menu size={23} />
//               )}
//             </button>

//           </div>

//         </nav>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="border-t border-[#DDD4CA] bg-[#FAF8F5] px-5 py-6 text-[#24201D] dark:border-[#3A312B] dark:bg-[#1C1714] dark:text-[#F5F1EB] md:hidden">

//             <div className="flex flex-col gap-5">

//               <Link
//                 to="/"
//                 onClick={() => setMenuOpen(false)}
//                 className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//               >
//                 Home
//               </Link>

//               <Link
//                 to="/shop"
//                 onClick={() => setMenuOpen(false)}
//                 className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//               >
//                 Shop
//               </Link>

//               <Link
//                 to="/category/men"
//                 onClick={() => setMenuOpen(false)}
//                 className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//               >
//                 Men
//               </Link>

//               <Link
//                 to="/category/women"
//                 onClick={() => setMenuOpen(false)}
//                 className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//               >
//                 Women
//               </Link>

//               <Link
//                 to="/category/shoes"
//                 onClick={() => setMenuOpen(false)}
//                 className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
//               >
//                 Shoes
//               </Link>

//             </div>

//           </div>
//         )}

//       </header>

//       {/* Login Popup */}
//       {loginOpen && (
//         <Login
//           onClose={() => setLoginOpen(false)}
//         />
//       )}
//     </>
//   )
// }

// export default Navbar

import { Link, useNavigate } from "react-router-dom"
import {
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from "lucide-react"
import { useEffect, useState } from "react"
import SearchBar from "../components/ui/SearchBar"
import DarkModeToggle from "../components/ui/DarkModeToggle"
import Login from "../pages/Login"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [loginOpen, setLoginOpen] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)

  const navigate = useNavigate()

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Men", path: "/category/men" },
    { name: "Women", path: "/category/women" },
    { name: "Shoes", path: "/category/shoes" },
  ]

  // Hide navbar when scrolling down on mobile
  useEffect(() => {
    let lastScrollY= window.scrollY

    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setShowNavbar(true)
        return
      }

      const currentScrollY = window.scrollY

      if (currentScrollY <= 10) {
        setShowNavbar(true)
      } else if (currentScrollY > lastScrollY) {
        setShowNavbar(false)
        setMenuOpen(false)
      } else if (currentScrollY < lastScrollY) {
        setShowNavbar(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()

    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
      setSearchTerm("")
      setMenuOpen(false)
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b border-[#DDD4CA] bg-[#FAF8F5] text-[#24201D] transition-transform duration-300 dark:border-[#3A312B] dark:bg-[#1C1714] dark:text-[#F5F1EB] ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-4 sm:px-4 lg:px-8">

          {/* Logo */}
          <Link
            to="/"
            className="shrink-0 text-lg font-bold tracking-widest transition hover:text-[#7A4B2A] sm:text-2xl dark:hover:text-[#C89B72]"
          >
            NOVAWEAR
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Search + Icons */}
          <div className="hidden items-center gap-5 md:flex">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onSubmit={handleSearch}
            />

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              aria-label="Account"
              className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <User size={20} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <Heart size={20} />
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <ShoppingBag size={20} />
            </Link>

            <DarkModeToggle />
          </div>

          {/* Mobile Icons */}
          <div className="ml-auto flex items-center gap-2 md:hidden">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onSubmit={handleSearch}
            />

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              aria-label="Account"
              className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <User size={18} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <Heart size={18} />
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="shrink-0 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              <ShoppingBag size={18} />
            </Link>

            <DarkModeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="shrink-0 p-1 transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-[#DDD4CA] bg-[#FAF8F5] px-5 py-6 text-[#24201D] dark:border-[#3A312B] dark:bg-[#1C1714] dark:text-[#F5F1EB] md:hidden">
            <div className="flex flex-col gap-5">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Login Popup */}
      {loginOpen && (
        <Login onClose={() => setLoginOpen(false)} />
      )}
    </>
  )
}

export default Navbar