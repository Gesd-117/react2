import { Link } from "react-router-dom"

const CardProd = ({ item }) => {
  return (
    <div className="col-md-3 h-100">
      <div className="card mb-4">
        <div className="card-header">
          <img src={item.thumbnail} alt={item.title} className="img-fluid" />
        </div>
        <div className="card-body text-center">
          <h3 className="fw-bold">{item.title}</h3>
          <br />
          <p className="small fw-bold">Marca: <span className="badge text-bg-success">{item.brand}</span> <b className="me-2" /> <span>Stock:</span> <span className="badge text-bg-success">{item.stock}</span></p>
          <p className="small fw-bold">Precio: <span className="badge text-bg-success">${item.price}</span></p>
        </div>
        <div className="card-footer text-center">
          <a href="#" className="btn btn-primary btn-sm me-2" data-bs-toggle="modal" data-bs-target={`#${item.id}`}>Modal</a>
          <Link to={`/detalle/${item.id}/${item.title}`} href="#" className="btn btn-danger btn-sm">Detalles</Link>
        </div>
      </div>
      <div>
        {/* Modal */}
        <div className="modal fade" id={item.id} tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">Detalles de {item.title}</h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-4"><img src={item.thumbnail} alt={item.title} /></div>
                  <div className="col-md-8">
                    <p className="text-center fw-bold fs-5">{item.title}</p>
                    <hr />
                    <p>
                      <span className="fw-bold">Codigo: {item.sku}</span> <br />
                      <span className="fw-bold">Categoria: {item.category}</span> <br />
                      <span className="fw-bold">Marca: {item.brand}</span> <br />
                      <span className="fw-bold">Existencia: {item.stock}</span> <br />

                      <p className="fs-small m-1">{item.description}</p>

                      <p className="fs-4 fw-bold text-success">Precio: ${item.price}</p>
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default CardProd