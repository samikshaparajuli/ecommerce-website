import { Link } from "react-router-dom"

const CategoryCard = ({ name, image, link }) => {
  return (
    <Link
      to={link}
      className="group relative block h-72 overflow-hidden rounded-2xl bg-[#EDE5DA] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#2A231E]"
    >
      <img
        src={image}
        alt={name}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent transition duration-300 group-hover:from-black/70" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-bold tracking-tight">
          {name}
        </h3>

        <p className="mt-2 text-sm font-medium text-[#E8CDB5] transition-transform duration-300 group-hover:translate-x-1">
          Shop now →
        </p>
      </div>
    </Link>
  )
}

export default CategoryCard