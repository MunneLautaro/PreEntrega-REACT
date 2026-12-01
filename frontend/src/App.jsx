import { lazy } from "react"
import Layout from "./components/Layout/Layout"
import ProductListContainer from "./components/Products/ProductListContainer/ProductListContainer"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"
import { Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const ProductFormContainer = lazy(
  () => import("./components/Products/ProductFormContainer/ProductFormContainer"),
)
const ProductDetail = lazy(
  () => import("./components/Products/ProductDetail/ProductDetail"),
)
const Cart = lazy(() => import("./components/Cart/Cart"))
const GestionCupones = lazy(
  () => import("./components/GestionCupones/GestionCupones"),
)
const Login = lazy(() => import("./components/Login/Login"))
const Registro = lazy(() => import("./components/Login/Registro"))
const Perfil = lazy(() => import("./components/Perfil/Perfil"))
const NotFound = lazy(() => import("./components/NotFound/NotFound"))

function App() {
  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
        className="app-toast-container"
      />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProductListContainer />} />
          <Route
            path="/addProduct"
            element={
              <ProtectedRoute rolesPermitidos={["admin"]}>
                <ProductFormContainer />
              </ProtectedRoute>
            }
          />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/admin/cupones"
            element={
              <ProtectedRoute rolesPermitidos={["admin"]}>
                <GestionCupones />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
