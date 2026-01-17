import { Link, useNavigate } from "react-router-dom"
import FiltroCategorias from "./FiltroCategorias"
import { useState } from "react"

const Header = () => {
  const [txtbuscar, setTxtbuscar] = useState('')

 
  const manejoTxt = (evento) => {
    //console.log("hola soy el programador")
      setTxtbuscar(event.target.value)    
  }

  const navigate = useNavigate()
  const manejoEnvio = (event) => {
    event.preventDefault()
    navigate('/busquedas', {
      state: txtbuscar,
    })
  }

  return (
    <nav className="navbar navbar-expand-lg bg-primary">
      <div className="container-fluid">
        <Link to={"/inicio"} className="navbar-brand" href="#">DUMMY JSON</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to={'/inicio'} className="nav-link" aria-current="page" href="#">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link to={'/movil'} className="nav-link" href="#">Movil</Link>
            </li>
            <li className="nav-item">
              <Link to={'/laptops'} className="nav-link" href="#">Laptops</Link>
            </li>
            <li className="nav-item">
              <Link to={'/perfumes'} className="nav-link" href="#">Perfumes</Link>
            </li>
            <li className="nav-item">
              <Link to={'/vehiculos'} className="nav-link" href="#">Vehiculos</Link>
            </li>
            <li className="nav-item">
              <Link to={'/tienda'} className="nav-link" href="#">Tienda</Link>
            </li>
           
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Categorias
              </a>
              <ul className="dropdown-menu">
              <FiltroCategorias/>
              </ul> 
            </li>
            <li className="nav-item">
                <Link to={'/contactos'} className="nav-link" href="#">Contactos</Link>
              </li>
          </ul>
          <form className="d-flex" role="search" onSubmit={manejoEnvio}>
            <input value={txtbuscar} onChange={manejoTxt} className="form-control me-2" type="search" placeholder="Buscar..." aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Buscar</button>
          </form>
        </div>
      </div>
    </nav>

  )
}

export default Header