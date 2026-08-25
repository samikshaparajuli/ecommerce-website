import { Link } from "react-router-dom"

function CategoryCard({ name, image, link }) {
  return (
    <Link
      to={link}
      className="group relative block h-72 overflow-hidden bg-gray-200"
    >
      <img
        src={image}
        alt={name}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/30" />

      <div className="absolute bottom-0 left-0 p-6 text-white">
        <h3 className="text-2xl font-bold">
          {name}
        </h3>

        <p className="mt-1 text-sm">
          Shop now →
        </p>
      </div>
    </Link>
  )
}

export default CategoryCard