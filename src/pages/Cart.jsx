import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { FaShoppingCart, FaTrash, FaPlus, FaMinus, FaCheckCircle } from 'react-icons/fa';
import { formatPrice } from '../utils/validation';
import { toast } from 'react-toastify';
import { updateProduct } from '../services/api';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const { fetchProducts } = useProducts();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFinalizePurchase = async () => {
    if (!isAuthenticated) {
      toast.warning('Debes iniciar sesión para finalizar la compra');
      navigate('/login');
      return;
    }

    setIsProcessing(true);
    
    try {
      for (const item of cart) {
        const newStock = item.stock - item.quantity;
        
        if (newStock < 0) {
          toast.error(`No hay suficiente stock de ${item.nombre}`);
          setIsProcessing(false);
          return;
        }

        await updateProduct(item.id, {
          nombre: item.nombre,
          categoria: item.categoria,
          precio: item.precio,
          imagen: item.imagen,
          stock: newStock,
          descripcion: item.descripcion || 'Producto de calidad',
        });
      }

      const total = getCartTotal();
      
      await fetchProducts();
      
      toast.success(`¡Compra exitosa por ${formatPrice(total)}! El stock se actualizó.`);
      clearCart();
      
      setTimeout(() => {
        navigate('/productos');
      }, 2000);
      
    } catch (error) {
      console.error('Error al finalizar compra:', error);
      toast.error('Error al procesar la compra. Por favor intenta nuevamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5">
        <div className="text-center bg-white rounded shadow-sm p-5">
          <FaShoppingCart size={80} className="text-muted mb-3" />
          <h3>Tu carrito está vacío</h3>
          <p className="text-muted">¡Agrega productos para comenzar tu compra!</p>
          <Link to="/productos">
            <button className="btn btn-success btn-lg">Ver Productos</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Carrito de Compras</h1>
        <button 
          onClick={clearCart}
          className="btn btn-outline-danger"
        >
          <FaTrash className="me-2" />
          Vaciar Carrito
        </button>
      </div>
      
      <div className="row g-4">
        <div className="col-lg-8">
          {cart.map(item => (
            <div key={item.id} className="card mb-3 border-0 shadow-sm">
              <div className="row g-0 align-items-center p-3">
                <div className="col-md-3">
                  <img 
                    src={item.imagen} 
                    alt={item.nombre}
                    className="img-fluid rounded"
                    style={{ height: '150px', width: '100%', objectFit: 'cover' }}
                  />
                </div>
                
                <div className="col-md-9">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5 className="fw-bold">{item.nombre}</h5>
                        <p className="text-muted small mb-2">{item.categoria}</p>
                        <p className="text-success fw-bold fs-5 mb-3">
                          {formatPrice(item.precio)}
                        </p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="btn btn-outline-danger btn-sm"
                      >
                        <FaTrash />
                      </button>
                    </div>
                    
                    <div className="d-flex align-items-center gap-3">
                      <div className="btn-group">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="btn btn-outline-secondary"
                        >
                          <FaMinus />
                        </button>
                        <button className="btn btn-outline-secondary" disabled>
                          {item.quantity}
                        </button>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="btn btn-outline-secondary"
                          disabled={item.quantity >= item.stock}
                        >
                          <FaPlus />
                        </button>
                      </div>
                      
                      <div className="ms-auto">
                        <p className="fw-bold fs-5 mb-0">
                          Subtotal: {formatPrice(item.precio * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: '100px' }}>
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Resumen del Pedido</h4>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Envío:</span>
                <span className="text-success">Gratis</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <strong className="fs-4">Total:</strong>
                <strong className="fs-4 text-success">
                  {formatPrice(getCartTotal())}
                </strong>
              </div>
              
              <div className="d-grid gap-2">
                <button 
                  className="btn btn-success btn-lg"
                  onClick={handleFinalizePurchase}
                  disabled={isProcessing}
                >
                  <FaCheckCircle className="me-2" />
                  {isProcessing ? 'Procesando...' : 'Finalizar Compra'}
                </button>
                
                {!isAuthenticated && (
                  <small className="text-center text-muted">
                    💡 Necesitas iniciar sesión para finalizar la compra
                  </small>
                )}
                
                <Link to="/productos">
                  <button className="btn btn-outline-secondary w-100">
                    Seguir Comprando
                  </button>
                </Link>
              </div>
              
              <div className="mt-4 text-center">
                <small className="text-muted">
                  🔒 Compra 100% segura
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
