import axios from "axios";

const API = "https://api.escuelajs.co/api/v1";

export const obtenerProductos = async () => {
    const response = await axios.get(`${API}/products`);
    return response.data;
};

export const obtenerProducto = async (id) => {
    const response = await axios.get(`${API}/products/${id}`);
    return response.data;
};