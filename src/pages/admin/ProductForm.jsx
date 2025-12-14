import { useState, useEffect } from 'react';
import { useProducts } from '../../context/ProductContext';
import { validateProductForm } from '../../utils/validation';
import { FaSave, FaTimes } from 'react-icons/fa';

const ProductForm = ({ product, onClose }) => {
  const { addProduct, editProduct } = useProducts();
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: '',
    precio: '',
    imagen: '',
    stock: '',
    descripcion: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        nombre: product.nombre || '',
        categoria: product.categoria || '',
        precio: product.precio || '',
        imagen: product.imagen || '',
        stock: product.stock || '',
        descripcion: product.descripcion || '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      precio: parseFloat(formData.precio),
      stock: parseInt(formData.stock),
    };

    const validationErrors = validateProductForm(productData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      if (product) {
        await editProduct(product.id, productData);
      } else {
        await addProduct(productData);
      }
      onClose();
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card border-0 shadow-lg mb-4">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">
          {product ? 'Editar Producto' : 'Nuevo Producto'}
        </h4>
      </div>
      <div className="card-body p-4">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="nombre" className="form-label fw-semibold">
                Nombre del Producto <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: Monitor LG UltraWide"
              />
              {errors.nombre && (
                <div className="invalid-feedback">{errors.nombre}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="categoria" className="form-label fw-semibold">
                Categoría <span className="text-danger">*</span>
              </label>
              <select
                className={`form-select ${errors.categoria ? 'is-invalid' : ''}`}
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
              >
                <option value="">Selecciona una categoría</option>
                <option value="Monitores">Monitores</option>
                <option value="Notebooks">Notebooks</option>
                <option value="Televisores">Televisores</option>
                <option value="Accesorios">Accesorios</option>
              </select>
              {errors.categoria && (
                <div className="invalid-feedback">{errors.categoria}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="precio" className="form-label fw-semibold">
                Precio <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  type="number"
                  className={`form-control ${errors.precio ? 'is-invalid' : ''}`}
                  id="precio"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  placeholder="0"
                  min="1"
                  step="0.01"
                />
                {errors.precio && (
                  <div className="invalid-feedback">{errors.precio}</div>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <label htmlFor="stock" className="form-label fw-semibold">
                Stock <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                min="0"
              />
              {errors.stock && (
                <div className="invalid-feedback">{errors.stock}</div>
              )}
            </div>

            <div className="col-12">
              <label htmlFor="imagen" className="form-label fw-semibold">
                URL de la Imagen <span className="text-danger">*</span>
              </label>
              <input
                type="url"
                className={`form-control ${errors.imagen ? 'is-invalid' : ''}`}
                id="imagen"
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                placeholder="https://..."
              />
              {errors.imagen && (
                <div className="invalid-feedback">{errors.imagen}</div>
              )}
              {formData.imagen && (
                <div className="mt-2">
                  <img 
                    src={formData.imagen} 
                    alt="Vista previa" 
                    className="img-thumbnail"
                    style={{ maxHeight: '150px' }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            <div className="col-12">
              <label htmlFor="descripcion" className="form-label fw-semibold">
                Descripción <span className="text-danger">*</span>
              </label>
              <textarea
                className={`form-control ${errors.descripcion ? 'is-invalid' : ''}`}
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows="4"
                placeholder="Describe el producto (mínimo 10 caracteres)"
              ></textarea>
              {errors.descripcion && (
                <div className="invalid-feedback">{errors.descripcion}</div>
              )}
              <small className="text-muted">
                {formData.descripcion.length} caracteres
              </small>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button 
              type="submit" 
              className="btn btn-success flex-fill"
              disabled={isSubmitting}
            >
              <FaSave className="me-2" />
              {isSubmitting ? 'Guardando...' : (product ? 'Actualizar' : 'Crear Producto')}
            </button>
            <button 
              type="button" 
              onClick={onClose}
              className="btn btn-outline-secondary flex-fill"
              disabled={isSubmitting}
            >
              <FaTimes className="me-2" />
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
