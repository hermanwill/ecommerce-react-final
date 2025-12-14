import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaLock, FaSignInAlt } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    navigate('/perfil');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const success = login(email, password);
    
    if (success) {
      navigate('/perfil');
    }
  };

  return (
    <>
      <Helmet>
        <title>Iniciar Sesión - TechStore Pro</title>
        <meta name="description" content="Inicia sesión en TechStore Pro" />
      </Helmet>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <FaUser size={50} className="text-success mb-3" />
                  <h2 className="fw-bold">Iniciar Sesión</h2>
                  <p className="text-muted">Accede a tu cuenta</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Correo Electrónico
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <FaUser className="text-muted" />
                      </span>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">
                      Contraseña
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <FaLock className="text-muted" />
                      </span>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-success btn-lg btn-custom">
                      <FaSignInAlt className="me-2" />
                      Iniciar Sesión
                    </button>
                  </div>
                  
                  <div className="alert alert-info">
                    <small>
                      <strong>💡 Consejo:</strong> Usa cualquier correo y contraseña para ingresar.
                      <br />
                      <strong>Admin:</strong> Usa un correo con "admin" en el nombre.
                    </small>
                  </div>
                </form>
                
                <div className="text-center mt-4">
                  <small className="text-muted">
                    ¿No tienes cuenta? Por ahora puedes usar cualquier credencial para acceder.
                  </small>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-3">
              <Link to="/" className="text-decoration-none">
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
