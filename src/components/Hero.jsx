import Button from "./ui/Button"

function Hero() {
  return (
    <section className="flex min-h-[70vh] items-center bg-gray-100 px-6 text-black dark:bg-gray-950 dark:text-white">
      <div className="mx-auto w-full max-w-7xl">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em]">
          New Collection
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
          Style that speaks for you.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Discover modern essentials designed for everyday
          confidence and effortless style.
        </p>

        <div className="mt-8">
          <Button>
            Shop Now
          </Button>
        </div>

      </div>
    </section>
  )
}

export default Hero