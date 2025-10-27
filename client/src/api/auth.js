import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth';

export const authEmployee = async (username, password) => {
    const res = await axios.post(API_URL, { username, password });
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