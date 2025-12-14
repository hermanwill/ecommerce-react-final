import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    toast.warning('Debes iniciar sesión para acceder');
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    toast.error('Acceso denegado. Solo para administradores');
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
