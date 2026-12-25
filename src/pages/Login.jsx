import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { X } from "lucide-react"
import FormInput from "../components/ui/FormInput"

const Login = ({ onClose }) => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    const savedUser =
      JSON.parse(localStorage.getItem("user")) || null

    if (!savedUser) {
      setError("No account found. Please register first.")
      return
    }

    if (
      formData.email !== savedUser.email ||
      formData.password !== savedUser.password
    ) {
      setError("Invalid email or password.")
      return
    }

    localStorage.setItem("isLoggedIn", "true")

    if (onClose) {
      onClose()
    }

    navigate("/dashboard")
  }

  const handleClose = () => {
    if (onClose) {
      onClose()
    } else {
      navigate("/")
    }
  }

  return (
    <main
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      {/* Login Popup */}
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#1C1714] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black dark:hover:bg-gray-800 dark:hover:text-white"
          aria-label="Close login"
        >
          <X size={22} />
        </button>

        {/* Heading */}
        <div className="pr-8 text-center">
          <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Welcome Back
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#24201D] dark:text-white">
            Login
          </h1>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          {error && (
            <div className="border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <FormInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />

          <FormInput
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            minLength={6}
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            Login
          </button>
        </form>

        {/* Register */}
        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            onClick={onClose}
            className="font-semibold text-primary hover:underline dark:text-accent"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Login

