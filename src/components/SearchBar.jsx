import { FaSearch } from 'react-icons/fa';
import { SearchWrapper } from '../styles/StyledComponents';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <SearchWrapper>
      <FaSearch size={18} />
      <input
        type="text"
        className="form-control"
        placeholder="Buscar productos por nombre o categoría..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Buscar productos"
      />
    </SearchWrapper>
  );
};

export default SearchBar;
