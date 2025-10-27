// src/hooks/useAuth.js
import { useState } from 'react';
import { authEmployee } from '../api/auth.js';

export const useAuth = () => {
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Login function
    const login = async (username, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await authEmployee(username, password); // returns user from API
            setEmployee(data); // optional if you want to keep in hook
            return data; // important: return user for Login page
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { employee, loading, error, login };
};
