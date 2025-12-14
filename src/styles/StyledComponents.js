import styled from 'styled-components';

export const Card = styled.div`
  background: var(--bg-white);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

export const Badge = styled.span`
  background-color: ${props => props.variant === 'success' ? 'var(--success-color)' : 
                                props.variant === 'danger' ? 'var(--danger-color)' : 
                                'var(--secondary-color)'};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
`;

export const PriceTag = styled.div`
  font-size: ${props => props.large ? '2rem' : '1.5rem'};
  font-weight: bold;
  color: var(--secondary-color);
  margin: ${props => props.large ? '1.5rem 0' : '1rem 0'};
`;

export const PageTitle = styled.h1`
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 2rem;
  font-size: 2.5rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const SectionTitle = styled.h2`
  color: var(--primary-color);
  font-weight: 600;
  margin-bottom: 1.5rem;
  font-size: 1.75rem;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: var(--bg-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);

  h3 {
    color: var(--text-light);
    margin-bottom: 1rem;
  }

  p {
    color: var(--text-light);
    margin-bottom: 2rem;
  }
`;

export const LoadingSpinner = styled.div`
  text-align: center;
  padding: 3rem;
  font-size: 1.5rem;
  color: var(--secondary-color);

  &::after {
    content: "";
    display: block;
    margin: 1rem auto;
    width: 40px;
    height: 40px;
    border: 4px solid var(--border-color);
    border-top-color: var(--secondary-color);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const SearchWrapper = styled.div`
  position: relative;
  margin-bottom: 2rem;

  input {
    padding-left: 2.5rem;
  }

  svg {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-light);
  }
`;

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 3rem;
  flex-wrap: wrap;
`;

export const PaginationButton = styled.button`
  padding: 0.5rem 1rem;
  border: 1px solid var(--border-color);
  background: ${props => props.active ? 'var(--secondary-color)' : 'var(--bg-white)'};
  color: ${props => props.active ? 'white' : 'var(--text-dark)'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 40px;

  &:hover:not(:disabled) {
    background: ${props => props.active ? 'var(--secondary-color)' : 'var(--bg-light)'};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 1rem;
`;

export const ModalContent = styled.div`
  background: var(--bg-white);
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  box-shadow: var(--shadow-lg);
  animation: slideUp 0.3s ease;

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const AdminBadge = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.35rem 0.85rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(102, 126, 234, 0.3);
`;
