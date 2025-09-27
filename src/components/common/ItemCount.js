import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './ItemCount.css';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [quantity, setQuantity] = useState(initial);

  const increment = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= stock) {
      onAdd(quantity);
    }
  };

  return (
    <div className="item-count">
      <div className="quantity-controls">
        <button 
          className="quantity-btn" 
          onClick={decrement}
          disabled={quantity <= 1}
        >
          <Minus size={16} />
        </button>
        
        <span className="quantity-display">{quantity}</span>
        
        <button 
          className="quantity-btn" 
          onClick={increment}
          disabled={quantity >= stock}
        >
          <Plus size={16} />
        </button>
      </div>
      
      <button 
        className="add-to-cart-btn"
        onClick={handleAddToCart}
        disabled={stock === 0}
      >
        {stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
      </button>
    </div>
  );
};

export default ItemCount;

