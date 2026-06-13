import axios from "axios";

const API = "https://api.escuelajs.co/api/v1";

export const obtenerUsuarios = async () => {
    const response = await axios.get(`${API}/users`);
    return response.data;
};