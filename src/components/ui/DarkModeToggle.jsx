import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  )

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("darkMode", "true")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("darkMode", "false")
    }
  }, [darkMode])

  return (
    <button
      onClick={() => setDarkMode((current) => !current)}
      className="rounded-full border border-gray-300 p-2 transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
      aria-label="Toggle dark mode"
    >
      {darkMode ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}

export default DarkModeToggle