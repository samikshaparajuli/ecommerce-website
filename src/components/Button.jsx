function Button({ children, variant = "dark", className = "", ...props }) {
  const styles = {
    dark: "bg-black text-white hover:bg-gray-800",
    light: "bg-white text-black hover:bg-gray-200",
    outline: "border border-black text-black hover:bg-black hover:text-white",
  }

  return (
    <button
      className={`px-8 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button