import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProductDetails from "./pages/ProductDetails"
import CategoryProducts from "./pages/CategoryProducts"
import SearchResults from "./pages/SearchResults"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/category/:categoryName"
         element={<CategoryProducts />} />
        <Route path="/search" element={<SearchResults />} />
          </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App