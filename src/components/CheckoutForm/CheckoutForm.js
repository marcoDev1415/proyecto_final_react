import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { createOrder } from '../../services/orderService';
import './CheckoutForm.css';

const CheckoutForm = () => {
  const { cart, getTotal, clear } = useCart();
  const [buyer, setBuyer] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleChange = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const order = {
      items: cart,
      buyer,
      total: getTotal(),
      date: new Date()
    };

    try {
      const orderResponse = await createOrder(order);
      setOrderId(orderResponse.id);
      clear();
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Error al procesar la orden. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="order-success">
        <div className="success-card">
          <h2>¡Compra Realizada con Éxito!</h2>
          <p>Tu orden ha sido procesada correctamente.</p>
          <div className="order-details">
            <p><strong>ID de la Orden:</strong> {orderId}</p>
            <p><strong>Total:</strong> ${getTotal().toLocaleString()}</p>
          </div>
          <p className="success-message">
            Recibirás un email de confirmación en breve.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <div className="checkout-form-section">
          <h2>Información de Contacto</h2>
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={buyer.name}
                onChange={handleChange}
                required
                placeholder="Ingresa tu nombre completo"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={buyer.email}
                onChange={handleChange}
                required
                placeholder="tu-email@ejemplo.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={buyer.phone}
                onChange={handleChange}
                required
                placeholder="Tu número de teléfono"
              />
            </div>

            <button 
              type="submit" 
              className="submit-order-btn"
              disabled={loading}
            >
              {loading ? 'Procesando...' : 'Confirmar Compra'}
            </button>
          </form>
        </div>

        <div className="order-summary-section">
          <div className="order-summary">
            <h3>Resumen del Pedido</h3>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.img} alt={item.name} />
                  <div className="order-item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">Cantidad: {item.quantity}</span>
                    <span className="item-price">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-total">
              <strong>Total: ${getTotal().toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;

