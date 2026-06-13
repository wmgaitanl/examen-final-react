import { useEffect, useState } from "react";
import ProductoCard from "../componentes/ProductoCard";
import { obtenerProductos } from "../service/productoService";

function Productos() {

    const [productos, setProductos] = useState([]);

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        const data = await obtenerProductos();
        setProductos(data);
    };

    return (
        <div className="products-container">

            <h1>Productos</h1>

            <div className="products-grid">
                {productos.map((producto) => (
                    <ProductoCard
                        key={producto.id}
                        producto={producto}
                    />
                ))}
            </div>

        </div>
    );
}

export default Productos;