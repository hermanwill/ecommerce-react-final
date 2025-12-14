export const validateProductForm = (productData) => {
  const errors = {};

  if (!productData.nombre || productData.nombre.trim() === '') {
    errors.nombre = 'El nombre es obligatorio';
  }

  if (!productData.precio || productData.precio <= 0) {
    errors.precio = 'El precio debe ser mayor a 0';
  }

  if (!productData.descripcion || productData.descripcion.trim().length < 10) {
    errors.descripcion = 'La descripción debe tener al menos 10 caracteres';
  }

  if (!productData.categoria || productData.categoria.trim() === '') {
    errors.categoria = 'La categoría es obligatoria';
  }

  if (!productData.imagen || productData.imagen.trim() === '') {
    errors.imagen = 'La URL de la imagen es obligatoria';
  }

  if (productData.stock === '' || productData.stock === null || productData.stock === undefined) {
    errors.stock = 'El stock es obligatorio';
  } else if (productData.stock < 0) {
    errors.stock = 'El stock no puede ser negativo';
  }

  return errors;
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(price);
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
