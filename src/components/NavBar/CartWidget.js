import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import './CartWidget.css';

const CartWidget = () => {
  const { getTotalQuantity } = useCart();
  const totalQuantity = getTotalQuantity();

  return (
    <Link to="/cart" className="cart-widget">
      <ShoppingCart size={24} />
      {totalQuantity > 0 && (
        <span className="cart-count">{totalQuantity}</span>
      )}
    </Link>
  );
};

export default CartWidget;

