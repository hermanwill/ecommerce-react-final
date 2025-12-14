import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { LoadingSpinner, PriceTag, Badge } from '../styles/StyledComponents';
import { FaShoppingCart, FaArrowLeft, FaBox } from 'react-icons/fa';
import { formatPrice } from '../utils/validation';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar el producto');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
  };

  if (loading) {
    return <LoadingSpinner>Cargando producto...</LoadingSpinner>;
  }

  if (error || !product) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error || 'Producto no encontrado'}</div>
        <button onClick={() => navigate('/productos')} className="btn btn-primary">
          Volver a Productos
        </button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.nombre} - TechStore Pro</title>
        <meta name="description" content={product.descripcion} />
      </Helmet>

      <div className="container py-5">
        <button 
          onClick={() => navigate('/productos')}
          className="btn btn-outline-secondary mb-4"
        >
          <FaArrowLeft className="me-2" />
          Volver a Productos
        </button>
        
        <div className="card border-0 shadow-lg">
          <div className="row g-0">
            <div className="col-md-6">
              <img 
                src={product.imagen} 
                alt={product.nombre}
                className="img-fluid rounded-start"
                style={{ width: '100%', height: '500px', objectFit: 'cover' }}
              />
            </div>
            
            <div className="col-md-6">
              <div className="card-body p-5">
                <div className="mb-3">
                  <Badge variant="success">{product.categoria}</Badge>
                </div>
                
                <h1 className="fw-bold mb-3">{product.nombre}</h1>
                
                <PriceTag large>{formatPrice(product.precio)}</PriceTag>
                
                <div className="mb-4">
                  {product.stock > 0 ? (
                    <div className="alert alert-success d-inline-flex align-items-center">
                      <FaBox className="me-2" />
                      <strong>{product.stock} unidades disponibles</strong>
                    </div>
                  ) : (
                    <div className="alert alert-danger">
                      <strong>Sin stock disponible</strong>
                    </div>
                  )}
                </div>
                
                <p className="lead mb-4">{product.descripcion || 'Excelente producto de alta calidad.'}</p>
                
                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-success btn-lg btn-custom"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <FaShoppingCart className="me-2" />
                    {product.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
                  </button>
                  
                  <button 
                    className="btn btn-outline-secondary"
                    onClick={() => navigate('/productos')}
                  >
                    Seguir Comprando
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
