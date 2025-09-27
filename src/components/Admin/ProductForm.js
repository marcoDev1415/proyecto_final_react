import React, { useState } from 'react';
import { Save, ArrowLeft, Upload } from 'lucide-react';
import { addProduct, updateProduct } from '../../services/productService';
import './ProductForm.css';

const ProductForm = ({ product = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product?.price || '',
    stock: product?.stock || '',
    category: product?.category || 'electronics',
    image: product?.image || ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = [
    { value: 'electronics', label: 'Electrónicos' },
    { value: 'clothing', label: 'Ropa' },
    { value: 'books', label: 'Libros' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Validar datos
      if (!formData.title || !formData.description || !formData.price || !formData.stock) {
        throw new Error('Todos los campos son obligatorios');
      }

      if (parseFloat(formData.price) <= 0) {
        throw new Error('El precio debe ser mayor a 0');
      }

      if (parseInt(formData.stock) < 0) {
        throw new Error('El stock no puede ser negativo');
      }

      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        image: formData.image || 'https://via.placeholder.com/300x300?text=Sin+Imagen'
      };

      if (product) {
        // Actualizar producto existente
        await updateProduct(product.id, productData);
      } else {
        // Agregar nuevo producto
        await addProduct(productData);
      }

      onSave();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="product-form-container">
      <div className="form-header">
        <button 
          type="button" 
          className="back-button"
          onClick={onCancel}
        >
          <ArrowLeft />
          Volver
        </button>
        <h2>{product ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="title">Nombre del Producto *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ej: iPhone 15 Pro"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Categoría *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="price">Precio *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Descripción *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe las características del producto..."
            rows="4"
            required
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="image">URL de la Imagen</label>
          <div className="image-input-group">
            <Upload className="upload-icon" />
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </div>
          <small>Si no proporcionas una imagen, se usará una imagen por defecto</small>
        </div>

        {formData.image && (
          <div className="image-preview">
            <p>Vista previa:</p>
            <img 
              src={formData.image} 
              alt="Vista previa"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300?text=Imagen+No+Válida';
              }}
            />
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="cancel-button"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="save-button"
            disabled={isLoading}
          >
            <Save />
            {isLoading ? 'Guardando...' : (product ? 'Actualizar' : 'Guardar')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
