import { useEffect, useState } from "react";
import UsuarioCard from "../componentes/UsuarioCard";
import { obtenerUsuarios } from "../service/usuarioService";

function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const cargarUsuarios = async () => {
        const data = await obtenerUsuarios();
        setUsuarios(data);
    };

    return (
        <div>
            <h1>Users Available</h1>

            <div className="users-grid">
                {usuarios.map((usuario) => (
                    <UsuarioCard
                        key={usuario.id}
                        usuario={usuario}
                    />
                ))}
            </div>
        </div>
    );
}

export default Usuarios;