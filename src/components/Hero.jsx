import Button from "./ui/Button"
import heroImage from "../assets/images/hero-fashion.jpg"
import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section
      className="relative flex min-h-[70vh] items-center bg-cover bg-center px-6 text-white"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Hero Content */}
      <div className="relative mx-auto w-full max-w-7xl">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#E5CDB7]">
          New Collection
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-1- traking-tighter md:text-7xl">
          Style that speaks for you.
        </h1>

        <p className="mt-6 max-w-xl text-lg font-extralight tracking-wide  text-gray-300">
          Discover modern essentials designed for everyday
          confidence and effortless style.
        </p>

        {/* <div className="mt-8">
          <Button>
            Shop Now
          </Button>
        </div> */}
        
        <div className="mt-8">
          <Button>
        <Link
        to="/shop"
        >
         Shop Now
      </Link>
          </Button>
      </div>
      </div>
    </section>
  
    
  )
}

export default Hero