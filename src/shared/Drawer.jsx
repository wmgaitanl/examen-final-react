import { Link } from "react-router-dom";

function Drawer() {
    return (
        <aside className="drawer">
            <h2>Menu</h2>

            <Link to="/">
                Products
            </Link>

            <Link to="/usuarios">
                Users
            </Link>
        </aside>
    );
}

export default Drawer;                