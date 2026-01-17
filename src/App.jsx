import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Inicio from "./pages/Inicio"
import Movil from "./pages/Movil"
import Tienda from "./pages/Tienda"
import Laptops from "./pages/Laptops"
import Error404 from "./pages/Error404"
import Contactos from "./pages/Contactos"
import Perfumes from "./pages/Perfumes"
import Vehiculos from "./pages/Vehiculos"
import Detalle from "./pages/Detalle"
import Categorias from "./pages/Categorias"
import Busquedas from "./pages/Busquedas"


const App = () => {
  return (
    <BrowserRouter>
    <div className="app">
      <Header/>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/movil" element={<Movil />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
        <Route path="/tienda" element={<Tienda />} />
        <Route path="/laptops" element={<Laptops />} />
        <Route path="/perfumes" element={<Perfumes />} />
        <Route path="/contactos" element={<Contactos />} />
        <Route path="/categorias/:cat" element={<Categorias />} />
        <Route path="/detalle/:id/:title" element={<Detalle />} />
        <Route path="/busquedas" element={<Busquedas/>} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App