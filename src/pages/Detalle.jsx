import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
const API = 'https://dummyjson.com/products/';


const Detalle = () => {   
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const parametros = useParams();
    const URI = API+parametros.id

    const navigate = useNavigate();

    const getDatos = async () => {
        try {
            const response = await fetch(URI);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log('datos cargados')
            console.log(data)
            setDatos(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los datos</h4>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="container">

            <div className="py-4">

            <button onClick={() => navigate(-1)} className="btn btn-secondary">
                    ← Volver
                </button>

            </div>

            <h4 className="text-center py-4"> Detalles del producto </h4>

            <div className="row">
                <div className="col-md-5">
                    <img src={datos.thumbnail} alt={datos.title} className="img-fluid" />
                </div>
                <div className="col-md-7">
                    <p className="fw-bold fs-4">{datos.title}</p>
                    <hr/>
                    <p>
                        <span className="fw-bold">Codigo: {datos.sku}</span> <br />
                        <span className="fw-bold">Categoria: {datos.category}</span> <br />
                        <span className="fw-bold">Marca: {datos.brand}</span> <br />
                        <span className="fw-bold">Existencia: {datos.stock}</span> <br />
                        <p className="fs-small m-1">{datos.description}</p>
                        <p className="fs-4 fw-bold text-success">Precio: ${datos.price}</p>
                    </p>
                </div>
            </div>

            {datos.reviews.map((review, index) =>(

            <div className="card p-2 m-5 bg-secondary">
                <p>Usuario: {review.reviewerName}</p>
                <p>Calificacion: {review.rating}/5</p>
                <p>Comentario: {review.comment}</p>
                <p>Fecha: {review.date}</p>

            </div>
            ))}

        </div>
    )
}

export default Detalle