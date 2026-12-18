import { Minus, Plus, Trash2 } from "lucide-react"

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <div className="flex gap-4 border-b pb-6">
      {/* Product Image */}
      <img
        src={item.image}
        alt={item.name}
        className="h-32 w-24 object-cover"
      />

      <div className="flex flex-1 flex-col justify-between">
        {/* Product Information */}
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500">
            {item.category}
          </p>

          <h2 className="mt-1 font-semibold">
            {item.name}
          </h2>

          <p className="mt-2 font-medium">
            Rs. {item.price}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center border border-gray-300">
            <button
              onClick={() => onDecrease(item.id)}
              className="p-2 hover:bg-gray-100"
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span className="px-4 text-sm">
              {item.quantity}
            </span>

            <button
              onClick={() => onIncrease(item.id)}
              className="p-2 hover:bg-gray-100"
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Remove */}
          <button
            onClick={() => onRemove(item.id)}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-black"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem