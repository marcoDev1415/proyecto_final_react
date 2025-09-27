import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';
import { getAllProducts, deleteProduct } from '../../services/productService';
import './ProductsManager.css';

const ProductsManager = ({ onEditProduct, onAddProduct }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'Todas las categorías' },
    { value: 'electronics', label: 'Electrónicos' },
    { value: 'clothing', label: 'Ropa' },
    { value: 'books', label: 'Libros' }
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const productsList = await getAllProducts();
      setProducts(productsList);
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleDelete = async (productId, productTitle) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${productTitle}"?`)) {
      try {
        await deleteProduct(productId);
        await loadProducts(); // Recargar la lista
      } catch (error) {
        console.error('Error eliminando producto:', error);
        alert('Error al eliminar el producto');
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  if (isLoading) {
    return (
      <div className="products-loading">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="products-manager">
      <div className="products-header">
        <h2>Gestión de Productos</h2>
        <button className="add-product-btn" onClick={onAddProduct}>
          <Plus />
          Agregar Producto
        </button>
      </div>

      <div className="products-filters">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-filter"
        >
          {categories.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="products-stats">
        <div className="stat">
          <Package className="stat-icon" />
          <span>{filteredProducts.length} productos encontrados</span>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <Package className="no-products-icon" />
          <h3>No hay productos</h3>
          <p>No se encontraron productos con los filtros aplicados.</p>
          <button className="add-first-product-btn" onClick={onAddProduct}>
            <Plus />
            Agregar primer producto
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.title}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x300?text=Sin+Imagen';
                  }}
                />
              </div>
              
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-category">{getCategoryLabel(product.category)}</p>
                <p className="product-price">{formatCurrency(product.price)}</p>
                <p className="product-stock">
                  Stock: <span className={product.stock < 5 ? 'low-stock' : 'normal-stock'}>
                    {product.stock}
                  </span>
                </p>
              </div>
              
              <div className="product-actions">
                <button 
                  className="edit-btn"
                  onClick={() => onEditProduct(product)}
                  title="Editar producto"
                >
                  <Edit2 />
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(product.id, product.title)}
                  title="Eliminar producto"
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsManager;
