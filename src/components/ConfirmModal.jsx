import { FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { ModalOverlay, ModalContent } from '../styles/StyledComponents';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, type = 'warning' }) => {
  if (!isOpen) return null;

  const isSuccess = type === 'success';

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-4">
          {isSuccess ? (
            <FaCheckCircle size={50} className="text-success mb-3" />
          ) : (
            <FaExclamationTriangle size={50} className="text-warning mb-3" />
          )}
          <h4 className="fw-bold">{title || '¿Estás seguro?'}</h4>
          <p className="text-muted">{message || 'Esta acción no se puede deshacer'}</p>
        </div>
        
        {!isSuccess && (
          <div className="d-flex gap-2">
            <button 
              className="btn btn-secondary flex-fill"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button 
              className="btn btn-danger flex-fill"
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              Confirmar
            </button>
          </div>
        )}
      </ModalContent>
    </ModalOverlay>
  );
};

export default ConfirmModal;
