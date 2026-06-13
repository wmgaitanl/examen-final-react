import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerProducto } from "../service/productoService";
import GaleriaImagenes from "../componentes/GaleriaImagenes";

function ProductoDetalle() {
    const { id } = useParams();

    const [producto, setProducto] = useState(null);

    useEffect(() => {
        cargarProducto();
    }, []);

    const cargarProducto = async () => {
        const data = await obtenerProducto(id);
        setProducto(data);
    };

    if (!producto) {
        return <h2>Cargando...</h2>;
    }

    return (
        <div className="detalle-page">

            <div className="detalle-container">

                <GaleriaImagenes
                    imagenes={producto.images}
                />

                <div className="detalle-info">

                    <span className="estado">
                        Nuevo
                    </span>

                    <h1>{producto.title}</h1>

                    <span className="marca">
                        {producto.category?.name}
                    </span>

                    <div className="detalle-precio">
                        ${producto.price}
                    </div>

                    <p className="envio">
                        Envío gratis
                    </p>

                    <hr />

                    <h3>Acerca de este producto</h3>

                    <p className="descripcion">
                        {producto.description}
                    </p>

                    <button className="boton-comprar">
                        COMPRAR AHORA
                    </button>

                    <button className="boton-carrito">
                        AGREGAR AL CARRITO
                    </button>

                </div>

            </div>

            <div className="descripcion-extra">
                <h2>Descripción</h2>
                <p>{producto.description}</p>
            </div>

        </div>
    );
}

export default ProductoDetalle;