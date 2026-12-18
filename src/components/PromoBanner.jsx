import Button from "./ui/Button"
import promoImage from "../assets/images/promo-fashion.jpg"

const PromoBanner = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div
        className="relative overflow-hidden rounded-2xl bg-cover dark:bg-black dark:text-white bg-[center_39%] px-8 py-16 text-center text-[#F8F3EC] shadow-sm md:px-16"
        style={{ backgroundImage: `url(${promoImage})` }}
      >

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10">

          <p className="text-sm uppercase tracking-[0.25em] text-[#E5CDB7]">
            Limited Offer
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Up to 30% Off
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[#E5DCD3]">
            Refresh your wardrobe with our latest collection.
          </p>

          <div className="mt-8">
            <Button variant="light">
              Explore Collection
            </Button>
          </div>

        </div>

      </div>
    </section>
  )
}

export default PromoBanner