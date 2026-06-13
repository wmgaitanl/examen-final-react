import { Link } from "react-router-dom";

function ProductoCard({ producto }) {
    return (
        <Link
            to={`/producto/${producto.id}`}
            className="product-card"
        >
            <img
                src={producto.images?.[0]}
                alt={producto.title}
            />

            <div className="product-info">

                <h3>{producto.title}</h3>

                <p>
                    {producto.description.slice(0, 80)}...
                </p>

                <span className="price">
                    ${producto.price}
                </span>

            </div>
        </Link>
    );
}

export default ProductoCard;