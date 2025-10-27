import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sales from './pages/Sales'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Reports from './pages/Reports'
import Products from './pages/Products'
import Cashierpos from './pages/Cashierpos'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <>
      <AuthProvider>

        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cashier-pos" element={<Cashierpos />} />
          </Routes>
        </Router>
      </AuthProvider>
    </>
  )
}

export default App