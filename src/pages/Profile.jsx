import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PageTitle, AdminBadge } from '../styles/StyledComponents';
import { FaUser, FaShoppingCart, FaDollarSign, FaBox } from 'react-icons/fa';
import { formatPrice } from '../utils/validation';

const Profile = () => {
  const { user, isAdmin } = useAuth();
  const { cart, getCartTotal } = useCart();

  return (
    <>
      <Helmet>
        <title>Mi Perfil - TechStore Pro</title>
      </Helmet>

      <div className="container py-5">
        <PageTitle>Mi Perfil</PageTitle>
        
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <FaUser size={80} className="text-success mb-3" />
                <h4 className="fw-bold mb-2">{user?.name}</h4>
                <p className="text-muted mb-3">{user?.email}</p>
                {isAdmin && <AdminBadge>Administrador</AdminBadge>}
              </div>
            </div>
          </div>
          
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Resumen de Compras</h4>
                
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="card bg-primary bg-opacity-10 border-0">
                      <div className="card-body text-center p-4">
                        <FaShoppingCart size={40} className="text-primary mb-2" />
                        <h3 className="fw-bold mb-1">{cart.length}</h3>
                        <p className="text-muted small mb-0">Productos en carrito</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="card bg-success bg-opacity-10 border-0">
                      <div className="card-body text-center p-4">
                        <FaDollarSign size={40} className="text-success mb-2" />
                        <h3 className="fw-bold mb-1">{formatPrice(getCartTotal())}</h3>
                        <p className="text-muted small mb-0">Total en carrito</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="card bg-warning bg-opacity-10 border-0">
                      <div className="card-body text-center p-4">
                        <FaBox size={40} className="text-warning mb-2" />
                        <h3 className="fw-bold mb-1">0</h3>
                        <p className="text-muted small mb-0">Órdenes completadas</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {isAdmin && (
              <div className="card border-0 shadow-sm mt-4 bg-gradient" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <div className="card-body p-4 text-white">
                  <h5 className="fw-bold mb-2">Panel de Administrador</h5>
                  <p className="mb-3">Tienes acceso completo a la gestión de productos</p>
                  <a href="/admin" className="btn btn-light">
                    Ir al Panel de Admin
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
