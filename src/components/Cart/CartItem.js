import React from 'react';
import { Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ id, name, img, price, quantity }) => {
  const { removeItem } = useCart();

  const handleRemove = () => {
    removeItem(id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={img} alt={name} />
      </div>
      
      <div className="cart-item-info">
        <h3 className="cart-item-name">{name}</h3>
        <div className="cart-item-details">
          <span className="cart-item-price">${price.toLocaleString()}</span>
          <span className="cart-item-quantity">Cantidad: {quantity}</span>
          <span className="cart-item-subtotal">
            Subtotal: ${(price * quantity).toLocaleString()}
          </span>
        </div>
      </div>
      
      <button 
        className="cart-item-remove"
        onClick={handleRemove}
        title="Eliminar producto"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;

