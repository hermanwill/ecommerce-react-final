import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { PageTitle, LoadingSpinner, EmptyState } from '../styles/StyledComponents';
import { FaBoxOpen } from 'react-icons/fa';

const Products = () => {
  const { products, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const filteredProducts = products.filter(product =>
    product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  if (loading) {
    return <LoadingSpinner>Cargando productos...</LoadingSpinner>;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Productos - TechStore Pro</title>
        <meta name="description" content="Explora nuestro catálogo completo de productos electrónicos" />
      </Helmet>

      <div className="container py-5">
        <PageTitle>Nuestros Productos</PageTitle>
        
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        
        {filteredProducts.length === 0 ? (
          <EmptyState>
            <FaBoxOpen size={80} className="text-muted mb-3" />
            <h3>No se encontraron productos</h3>
            <p>Intenta con otros términos de búsqueda</p>
          </EmptyState>
        ) : (
          <>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {currentProducts.map(product => (
                <div key={product.id} className="col">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
            
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Products;
