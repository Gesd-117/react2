import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CardProd from "../components/CardProd";
const API = 'https://dummyjson.com/products/category/vehicle';

const Vehiculos = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log('datos cargados')
            console.log(data)
            setDatos(data.products);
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
            <h4 className="text-center py-4">Lista de Vehiculos ({datos.length})</h4>
            <div className="row">
                {datos.map((item) => (
                    <CardProd key={item.id} item={item} />

                ))}
            </div>
        </div>
    )
}

export default Vehiculos