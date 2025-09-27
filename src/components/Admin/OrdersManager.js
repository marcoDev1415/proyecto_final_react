import React, { useState, useEffect } from 'react';
import { ShoppingCart, Calendar, User, Package, Eye } from 'lucide-react';
import { getAllOrders } from '../../services/orderService';
import './OrdersManager.css';

const OrdersManager = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const ordersList = await getAllOrders();
      setOrders(ordersList);
    } catch (error) {
      console.error('Error cargando órdenes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('es-AR');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'completed':
        return '#28a745';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'completed':
        return 'Completada';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="orders-loading">
        <div className="loading-spinner"></div>
        <p>Cargando órdenes...</p>
      </div>
    );
  }

  return (
    <div className="orders-manager">
      <div className="orders-header">
        <h2>Gestión de Órdenes</h2>
        <div className="orders-stats">
          <div className="stat-item">
            <ShoppingCart className="stat-icon" />
            <span>{orders.length} órdenes totales</span>
          </div>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <ShoppingCart className="no-orders-icon" />
          <h3>No hay órdenes</h3>
          <p>Aún no se han realizado órdenes en la tienda.</p>
        </div>
      ) : (
        <div className="orders-container">
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-id">
                    <Package className="order-icon" />
                    <span>Orden #{order.id.slice(-6)}</span>
                  </div>
                  <div 
                    className="order-status"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {getStatusLabel(order.status)}
                  </div>
                </div>

                <div className="order-info">
                  <div className="info-item">
                    <User className="info-icon" />
                    <div>
                      <p className="info-label">Cliente</p>
                      <p className="info-value">{order.buyer.name}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <Calendar className="info-icon" />
                    <div>
                      <p className="info-label">Fecha</p>
                      <p className="info-value">{formatDate(order.date)}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <ShoppingCart className="info-icon" />
                    <div>
                      <p className="info-label">Total</p>
                      <p className="info-value total">{formatCurrency(order.total)}</p>
                    </div>
                  </div>
                </div>

                <div className="order-actions">
                  <button 
                    className="view-details-btn"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye />
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal de detalles de orden */}
      {selectedOrder && (
        <div className="order-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detalles de la Orden #{selectedOrder.id.slice(-6)}</h3>
              <button 
                className="close-modal"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-content">
              <div className="order-customer">
                <h4>Información del Cliente</h4>
                <p><strong>Nombre:</strong> {selectedOrder.buyer.name}</p>
                <p><strong>Email:</strong> {selectedOrder.buyer.email}</p>
                <p><strong>Teléfono:</strong> {selectedOrder.buyer.phone}</p>
              </div>

              <div className="order-products">
                <h4>Productos</h4>
                <div className="products-list">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="product-item">
                      <span className="product-name">{item.title}</span>
                      <span className="product-quantity">x{item.quantity}</span>
                      <span className="product-price">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Total:</span>
                  <span className="total-amount">{formatCurrency(selectedOrder.total)}</span>
                </div>
                <div className="summary-row">
                  <span>Estado:</span>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(selectedOrder.status) }}
                  >
                    {getStatusLabel(selectedOrder.status)}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Fecha:</span>
                  <span>{formatDate(selectedOrder.date)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersManager;
