import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaShippingFast, FaShieldAlt, FaCreditCard, FaHeadset } from 'react-icons/fa';
import { PageTitle } from '../styles/StyledComponents';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>TechStore Pro - Tu tienda de electrónicos online</title>
        <meta name="description" content="Encuentra los mejores productos electrónicos: monitores, notebooks, televisores y más. Envío gratis y pago seguro." />
        <meta name="keywords" content="electrónicos, monitores, notebooks, televisores, tienda online" />
      </Helmet>

      <div className="bg-dark text-white py-5">
        <div className="container text-center">
          <PageTitle className="text-white display-4 mb-4">
            Bienvenido a TechStore Pro
          </PageTitle>
          <p className="lead mb-4">
            Tu tienda de confianza para productos electrónicos de calidad
          </p>
          <Link to="/productos">
            <button className="btn btn-success btn-lg btn-custom px-5">
              Ver Catálogo Completo
            </button>
          </Link>
        </div>
      </div>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-3 col-sm-6">
            <div className="card h-100 border-0 shadow-sm text-center p-4 fade-in">
              <FaShippingFast size={50} className="text-success mx-auto mb-3" />
              <h5 className="fw-bold">Envío Gratis</h5>
              <p className="text-muted small">
                En compras mayores a $50.000
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card h-100 border-0 shadow-sm text-center p-4 fade-in" style={{ animationDelay: '0.1s' }}>
              <FaCreditCard size={50} className="text-primary mx-auto mb-3" />
              <h5 className="fw-bold">Pago Seguro</h5>
              <p className="text-muted small">
                Todas tus transacciones protegidas
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card h-100 border-0 shadow-sm text-center p-4 fade-in" style={{ animationDelay: '0.2s' }}>
              <FaShieldAlt size={50} className="text-warning mx-auto mb-3" />
              <h5 className="fw-bold">Garantía Oficial</h5>
              <p className="text-muted small">
                Productos con garantía del fabricante
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="card h-100 border-0 shadow-sm text-center p-4 fade-in" style={{ animationDelay: '0.3s' }}>
              <FaHeadset size={50} className="text-info mx-auto mb-3" />
              <h5 className="fw-bold">Soporte 24/7</h5>
              <p className="text-muted small">
                Asistencia cuando la necesites
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Categorías Destacadas</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow hover-lift">
                <div className="card-body text-center p-4">
                  <h4 className="fw-bold">📱 Monitores</h4>
                  <p className="text-muted">
                    Pantallas de alta calidad para tu setup
                  </p>
                  <Link to="/productos" className="btn btn-outline-dark">
                    Ver Monitores
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow hover-lift">
                <div className="card-body text-center p-4">
                  <h4 className="fw-bold">💻 Notebooks</h4>
                  <p className="text-muted">
                    Potencia y portabilidad en un solo lugar
                  </p>
                  <Link to="/productos" className="btn btn-outline-dark">
                    Ver Notebooks
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow hover-lift">
                <div className="card-body text-center p-4">
                  <h4 className="fw-bold">📺 Televisores</h4>
                  <p className="text-muted">
                    La mejor experiencia visual para tu hogar
                  </p>
                  <Link to="/productos" className="btn btn-outline-dark">
                    Ver Televisores
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
