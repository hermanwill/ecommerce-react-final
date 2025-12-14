import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Card, ProductImage, PriceTag, Badge } from '../styles/StyledComponents';
import { FaShoppingCart, FaEye } from 'react-icons/fa';
import { formatPrice } from '../utils/validation';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleCardClick = () => {
    navigate(`/producto/${product.id}`);
  };

  return (
    <Card onClick={handleCardClick} className="fade-in" style={{ cursor: 'pointer' }}>
      <ProductImage 
        src={product.imagen} 
        alt={product.nombre}
        loading="lazy"
      />
      
      <div className="mb-2">
        <Badge variant="success">{product.categoria}</Badge>
      </div>
      
      <h5 className="fw-bold text-dark mb-2">{product.nombre}</h5>
      
      <PriceTag>{formatPrice(product.precio)}</PriceTag>
      
      <div className="mb-3">
        {product.stock > 0 ? (
          <small className="text-success">
            <i className="fas fa-check-circle me-1"></i>
            Stock: {product.stock} disponibles
          </small>
        ) : (
          <small className="text-danger">
            <i className="fas fa-times-circle me-1"></i>
            Sin stock
          </small>
        )}
      </div>
      
      <div className="d-grid gap-2">
        <button 
          className="btn btn-success btn-custom"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <FaShoppingCart className="me-2" />
          {product.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
        </button>
        
        <button 
          className="btn btn-outline-secondary btn-sm"
          onClick={handleCardClick}
        >
          <FaEye className="me-2" />
          Ver Detalles
        </button>
      </div>
    </Card>
  );
};

export default ProductCard;
