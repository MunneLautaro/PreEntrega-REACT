import { Suspense } from "react"
import { Helmet } from "react-helmet"
import Footer from "../Footer/Footer"
import Header from "../Header/Header"
import Loader from "../ui/Loader"
import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <div>
      <Helmet
        htmlAttributes={{ lang: "es" }}
        titleTemplate="%s | React&Music"
        defaultTitle="React&Music | Tienda de instrumentos musicales"
      >
        <meta
          name="description"
          content="React&Music: tienda online de instrumentos musicales. Guitarras, teclados, percusión, vientos y más."
        />
        <meta
          name="keywords"
          content="instrumentos musicales, guitarras, teclados, percusión, vientos, tienda online"
        />
        <meta property="og:site_name" content="React&Music" />
        <meta property="og:locale" content="es_AR" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Header />
      <main>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
