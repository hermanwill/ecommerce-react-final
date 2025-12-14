import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { PaginationWrapper, PaginationButton } from '../styles/StyledComponents';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];
  
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <PaginationWrapper>
      <PaginationButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Página anterior"
      >
        <FaChevronLeft />
      </PaginationButton>
      
      {startPage > 1 && (
        <>
          <PaginationButton onClick={() => onPageChange(1)}>
            1
          </PaginationButton>
          {startPage > 2 && <span className="px-2">...</span>}
        </>
      )}
      
      {pages.map(page => (
        <PaginationButton
          key={page}
          active={page === currentPage}
          onClick={() => onPageChange(page)}
          aria-label={`Página ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </PaginationButton>
      ))}
      
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="px-2">...</span>}
          <PaginationButton onClick={() => onPageChange(totalPages)}>
            {totalPages}
          </PaginationButton>
        </>
      )}
      
      <PaginationButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Página siguiente"
      >
        <FaChevronRight />
      </PaginationButton>
    </PaginationWrapper>
  );
};

export default Pagination;
