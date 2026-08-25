import Button from "./ui/Button"

function PromoBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="bg-black px-8 py-16 text-center text-white md:px-16">
        <p className="text-sm uppercase tracking-widest text-gray-400">
          Limited Offer
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Up to 30% Off
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-gray-400">
          Refresh your wardrobe with our latest collection.
        </p>

        <div className="mt-8">
          <Button variant="light">
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner