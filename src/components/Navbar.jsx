import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaShoppingCart, FaUser, FaSignOutAlt, FaHome, FaBox, FaCog } from 'react-icons/fa';
import { AdminBadge } from '../styles/StyledComponents';

const Navbar = () => {
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const cartCount = getCartItemsCount();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold fs-4">
          <FaShoppingCart className="me-2" />
          TechStore Pro
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaHome className="me-1" /> Inicio
              </NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink 
                to="/productos" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FaBox className="me-1" /> Productos
              </NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink 
                to="/carrito" 
                className={({ isActive }) => `nav-link position-relative ${isActive ? 'active' : ''}`}
              >
                <FaShoppingCart className="me-1" /> Carrito
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                    {cartCount}
                  </span>
                )}
              </NavLink>
            </li>
            
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <li className="nav-item">
                    <NavLink 
                      to="/admin" 
                      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                      <FaCog className="me-1" /> Admin
                    </NavLink>
                  </li>
                )}
                
                <li className="nav-item">
                  <NavLink 
                    to="/perfil" 
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    <FaUser className="me-1" /> 
                    {user?.name}
                    {isAdmin && <AdminBadge className="ms-2">Admin</AdminBadge>}
                  </NavLink>
                </li>
                
                <li className="nav-item">
                  <button 
                    onClick={logout} 
                    className="btn btn-outline-light btn-sm ms-2"
                  >
                    <FaSignOutAlt className="me-1" /> Salir
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink 
                  to="/login" 
                  className="btn btn-outline-light btn-sm ms-2"
                >
                  <FaUser className="me-1" /> Iniciar Sesión
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
