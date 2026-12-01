import { createRoot } from "react-dom/client"
import "bootstrap/dist/css/bootstrap.min.css"
import "./index.css"
import App from "./App.jsx"
import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./providers/CartProvider.jsx"
import { ConfirmProvider } from "./providers/ConfirmProvider.jsx"
import { AuthProvider } from "./providers/AuthProvider.jsx"
import { SearchProvider } from "./providers/SearchProvider.jsx"

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <SearchProvider>
          <ConfirmProvider>
            <App />
          </ConfirmProvider>
        </SearchProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>,
)
