import { useState } from "react";

function GaleriaImagenes({ imagenes }) {
    const [imagenActiva, setImagenActiva] = useState(imagenes[0]);

    return (
        <div className="galeria">

            <div className="miniaturas">
                {imagenes.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt=""
                        className={imagenActiva === img ? "activa" : ""}
                        onClick={() => setImagenActiva(img)}
                    />
                ))}
            </div>

            <div className="imagen-contenedor">
                <img
                    src={imagenActiva}
                    alt=""
                    className="imagen-principal"
                />
            </div>

        </div>
    );
}

export default GaleriaImagenes;