import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../../context/ProductContext';
import { PageTitle, LoadingSpinner } from '../../styles/StyledComponents';
import { FaPlus, FaEdit, FaTrash, FaBoxOpen } from 'react-icons/fa';
import ProductForm from './ProductForm';
import ConfirmModal from '../../components/ConfirmModal';
import { formatPrice } from '../../utils/validation';

const AdminPanel = () => {
  const { products, loading, removeProduct } = useProducts();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async () => {
    if (productToDelete) {
      await removeProduct(productToDelete.id);
      setProductToDelete(null);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  if (loading && products.length === 0) {
    return <LoadingSpinner>Cargando panel de administración...</LoadingSpinner>;
  }

  return (
    <>
      <Helmet>
        <title>Panel de Administración - TechStore Pro</title>
      </Helmet>

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <PageTitle className="mb-0">Panel de Administración</PageTitle>
          <button 
            onClick={() => setShowForm(true)}
            className="btn btn-success btn-lg"
          >
            <FaPlus className="me-2" />
            Nuevo Producto
          </button>
        </div>

        {showForm ? (
          <ProductForm 
            product={editingProduct}
            onClose={handleCloseForm}
          />
        ) : (
          <>
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-3">
                  <FaBoxOpen className="me-2 text-primary" />
                  Total de Productos: {products.length}
                </h5>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th className="text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        <img 
                          src={product.imagen} 
                          alt={product.nombre}
                          style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                      </td>
                      <td>
                        <strong>{product.nombre}</strong>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{product.categoria}</span>
                      </td>
                      <td className="fw-bold text-success">
                        {formatPrice(product.precio)}
                      </td>
                      <td>
                        {product.stock > 0 ? (
                          <span className="badge bg-success">{product.stock}</span>
                        ) : (
                          <span className="badge bg-danger">Sin stock</span>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-2 justify-content-center">
                          <button 
                            onClick={() => handleEdit(product)}
                            className="btn btn-warning btn-sm"
                            title="Editar producto"
                          >
                            <FaEdit />
                          </button>
                          <button 
                            onClick={() => setProductToDelete(product)}
                            className="btn btn-danger btn-sm"
                            title="Eliminar producto"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <ConfirmModal
          isOpen={!!productToDelete}
          onClose={() => setProductToDelete(null)}
          onConfirm={handleDelete}
          title="¿Eliminar producto?"
          message={`¿Estás seguro de eliminar "${productToDelete?.nombre}"? Esta acción no se puede deshacer.`}
        />
      </div>
    </>
  );
};

export default AdminPanel;
