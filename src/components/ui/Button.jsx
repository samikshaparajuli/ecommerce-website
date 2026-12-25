const Button = ({ children, variant = "dark", className = "", ...props }) => {
  const styles = {
    dark: "bg-primary text-white hover:bg-primary-dark rounded-lg font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    light: "bg-white text-text hover:bg-accent rounded-lg font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
    outline: "border border-border text-text hover:border-primary hover:text-primary rounded-lg transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
  };

  return (
    <button
      className={`px-8 py-3 text-sm font-light transition tracking-widest ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
