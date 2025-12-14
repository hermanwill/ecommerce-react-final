# TechStore Pro - Proyecto Final eCommerce

Proyecto de eCommerce con React + Vite cumpliendo los requerimientos de la entrega final.

## Requerimientos Implementados

### Requerimiento #1: Gestión del Carrito y Autenticación
- CarritoContext con Context API
- Funciones: agregar, eliminar y vaciar carrito
- AuthContext para autenticación
- Login simulado con localStorage
- Rutas protegidas (Perfil y Panel Admin)

### Requerimiento #2: CRUD de Productos con MockAPI
- Formulario controlado con useState
- Validaciones: nombre obligatorio, precio > 0, descripción mínima 10 caracteres
- Crear productos (POST a MockAPI)
- Editar productos (PUT a MockAPI)
- Eliminar productos (DELETE a MockAPI)
- Mensajes de error y confirmaciones
- Modal de confirmación antes de eliminar
- Manejo de estados de carga y error

### Requerimiento #3: Optimización de Diseño y Responsividad
- Bootstrap para sistema de grillas responsive
- styled-components para estilos personalizados
- React Icons en botones y elementos
- React Toastify para notificaciones
- React Helmet para SEO (títulos y meta tags)
- Etiquetas ARIA para accesibilidad

### Requerimiento #4: Búsqueda y Paginación
- Barra de búsqueda funcional
- Filtrado por nombre y categoría
- Paginador de productos

### Requerimiento #5: Preparación para Despliegue
- Compatible con móviles, tablets y escritorios
- Código optimizado
- Documentación en README.md
- Listo para Vercel

## Instalación

```bash
npm install
npm run dev
```

## Configuración MockAPI

1. URL actual configurada: `https://690011e7e02b16d175400e0c.mockapi.io/api/v1`
2. Recurso: `productos`
3. Campos requeridos: nombre, categoria, precio, imagen, stock, descripcion

## Credenciales

**Usuario normal:**
- Email: usuario@email.com
- Password: cualquiera

**Administrador:**
- Email: admin@email.com
- Password: cualquiera

## Deploy en Vercel

```bash
git push origin main
```

Vercel detecta automáticamente la configuración de Vite.

## Tecnologías

- React 18
- Vite
- React Router DOM
- Bootstrap 5
- styled-components
- React Icons
- React Toastify
- React Helmet Async
- MockAPI
