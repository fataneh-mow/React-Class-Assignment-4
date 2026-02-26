import { Routes } from "react-router-dom"
import AppLayout from "./layouts/AppLayout"
import { Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import ProductsLayout from "./layouts/ProductsLayout"
import ProductDetails from "./components/ProductsDetails"
import "./index.css"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route element={< ProductsLayout />}>
          <Route path="/products" element={<Products />} />
          <Route path="products/:productId" element={<ProductDetails />}></Route>
        </Route>
        <Route path="*" element={<NotFound />}></Route>
      </Route>
    </Routes>
  )
}

export default App
