// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
    const { user } = useAuthContext();

    if (!user) {
        // not logged in → redirect to login
        return <Navigate to="/" replace />;
    }

    return children; // logged in → show route
};

export default ProtectedRoute;
