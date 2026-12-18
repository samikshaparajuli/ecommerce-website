import { Link } from "react-router-dom"
import { Mail } from "lucide-react"

const Footer = () => {
  const FooterItems =[
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Men", path: "/category/men" },
    { name: "Women", path: "/category/women" },
    { name: "Shoes", path: "/category/shoes" },
  ]

  const FooterAccItems =[
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
    { name: "My Account", path: "/dashboard" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Orders", path: "/orders" },
  ]

  const socialLinks = [
  { name: "Instagram", href: "#", icon: "IG" },
  { name: "Facebook", href: "#", icon: "f" },
  { name: "Twitter", href: "#", icon: "𝕏" },
  {
    name: "Email",
    href: "mailto:hello@novawear.com",
    icon: <Mail size={19} />,
  },
];

  return (
    <footer className="bg-[#3F3025] text-[#F5F1EB]">

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-bold tracking-[0.2em] transition hover:text-[#E5CDB7]"
            >
              NOVAWEAR
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-[#D2C5BA]">
              Modern essentials designed for everyday
              confidence and effortless style.
            </p>

            {/* Social Links */}
            {/* <div className="mt-6 flex gap-5">

              <a
                href="#"
                aria-label="Instagram"
                className="text-sm font-bold transition duration-300 hover:-translate-y-1 hover:text-[#E5CDB7]"
              >
                IG
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="text-sm font-bold transition duration-300 hover:-translate-y-1 hover:text-[#E5CDB7]"
              >
                f
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="text-sm font-bold transition duration-300 hover:-translate-y-1 hover:text-[#E5CDB7]"
              >
                𝕏
              </a>

              <a
                href="mailto:hello@novawear.com"
                aria-label="Email"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#E5CDB7]"
              >
                <Mail size={19} />
              </a>

            </div>
          </div> */}

          <div className="mt-6 flex gap-5">
           {socialLinks.map((social) => (
          <a
           key={social.name}
           href={social.href}
           aria-label={social.name}
           className="text-sm font-bold transition duration-300 hover:-translate-y-1 hover:text-[#E5CDB7]"
           >
            {social.icon}
        </a>
      ))}
    </div>
</div>
          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E5CDB7]">
              Shop
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-[#D2C5BA]">

              {/* <Link
                to="/shop"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                All Products
              </Link>

              <Link
                to="/category/men"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Men
              </Link>

              <Link
                to="/category/women"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Women
              </Link>

              <Link
                to="/category/shoes"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Shoes
              </Link> */}

            {FooterItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
              >
                {item.name}
              </Link>
            ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E5CDB7]">
              Account
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-[#D2C5BA]">

              {/* <Link
                to="/login"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Register
              </Link>

              <Link
                to="/dashboard"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                My Account
              </Link>

              <Link
                to="/wishlist"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Wishlist
              </Link>

              <Link
                to="/orders"
                className="transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Orders
              </Link> */}

                  {FooterAccItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition hover:text-[#7A4B2A] dark:hover:text-[#C89B72]"
              >
                {item.name}
              </Link>
            ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E5CDB7]">
              Contact
            </h3>

            <div className="mt-5 space-y-3 text-sm text-[#D2C5BA]">

              <p>
                Have a question?
              </p>

              <a
                href="mailto:hello@novawear.com"
                className="block transition duration-300 hover:text-white"
              >
                hello@novawear.com
              </a>

              <p className="pt-2 leading-6">
                We're here to help with your
                shopping experience.
              </p>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-[#6B5748] pt-6 text-center text-sm text-[#BEB1A7]">
          <p>
            © {new Date().getFullYear()} NOVAWEAR. All rights reserved.
          </p>
        </div>

      </div>

         </footer>
  )
}

export default Footer