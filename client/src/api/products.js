import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const getProducts = async () => {
    const res = await axios.get(API_URL + '/fetch-products');
    return res.data;
};

// export const addProduct = async (data) => {
//     const res = await axios.post(API_URL, data);
//     return res.data;
// };

// export const updateProduct = async (id, data) => {
//     const res = await axios.put(`${API_URL}/${id}`, data);
//     return res.data;
// };

// export const deleteProduct = async (id) => {
//     const res = await axios.delete(`${API_URL}/${id}`);
//     return res.data;
// };
