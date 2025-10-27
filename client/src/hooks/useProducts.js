import { useState, useEffect } from 'react';
import { getProducts } from '../api/products';
// import { getProducts, addProduct, updateProduct, deleteProduct } from '../api/products';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all products
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // // Add product
    // const createProduct = async (product) => {
    //     const newProduct = await addProduct(product);
    //     setProducts([...products, newProduct]);
    // };

    // // Update product
    // const editProduct = async (id, updatedData) => {
    //     const updated = await updateProduct(id, updatedData);
    //     setProducts(products.map((p) => (p.id === id ? updated : p)));
    // };

    // // Delete product
    // const removeProduct = async (id) => {
    //     await deleteProduct(id);
    //     setProducts(products.filter((p) => p.id !== id));
    // };

    useEffect(() => {
        fetchProducts();
    }, []);

    // return { products, loading, error, createProduct, editProduct, removeProduct, fetchProducts };
    return { products, loading, error, fetchProducts };
};