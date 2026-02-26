import { Routes } from "react-router-dom"
import AppLayout from "./layouts/AppLayout"
import { Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import About from "./pages/About"
import ProductsLayout from "./layouts/ProductsLayout"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route element={< ProductsLayout />}>
          <Route path="/products" element={<Products />} />
        </Route>
        <Route path="/about" element={<About />} />

      </Route>
    </Routes>
  )
}

export default App
