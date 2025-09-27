import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import CartItem from './CartItem';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, clear, getTotal, getTotalQuantity } = useCart();

  if (getTotalQuantity() === 0) {
    return (
      <div className="empty-cart">
        <ShoppingBag size={64} />
        <h2>Tu carrito está vacío</h2>
        <p>¡Agrega productos y comienza a comprar!</p>
        <Link to="/" className="continue-shopping-btn">
          Ir a comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Tu Carrito</h2>
        <button onClick={clear} className="clear-cart-btn">
          Vaciar Carrito
        </button>
      </div>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>
        
        <div className="cart-summary">
          <div className="summary-card">
            <h3>Resumen del Pedido</h3>
            <div className="summary-row">
              <span>Productos ({getTotalQuantity()})</span>
              <span>${getTotal().toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Envío</span>
              <span>Gratis</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${getTotal().toLocaleString()}</span>
            </div>
            <Link to="/checkout" className="checkout-btn">
              Finalizar Compra
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

