function UsuarioCard({ usuario }) {
    return (
        <div className="user-card">

            <img
                src={usuario.avatar}
                alt={usuario.name}
            />

            <div className="user-info">
                <h3>{usuario.name}</h3>
                <p>{usuario.email}</p>
            </div>

        </div>
    );
}

export default UsuarioCard;