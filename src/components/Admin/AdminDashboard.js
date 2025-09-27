import React, { useState, useEffect } from 'react';
import { Package, ShoppingCart, TrendingUp, Users, Plus, Download } from 'lucide-react';
import { getAllProducts } from '../../services/productService';
import { getAllOrders } from '../../services/orderService';
import { addSampleProducts } from '../../firebase/sampleProducts';
import './AdminDashboard.css';

const AdminDashboard = ({ setCurrentView }) => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockProducts: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Cargar productos
      const products = await getAllProducts();
      
      // Cargar órdenes
      const orders = await getAllOrders();
      
      // Calcular estadísticas
      const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
      const lowStock = products.filter(product => product.stock < 5).length;
      
      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue,
        lowStockProducts: lowStock
      });

      // Obtener las 5 órdenes más recientes
      const sortedOrders = orders
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
      
      setRecentOrders(sortedOrders);
      
    } catch (error) {
      console.error('Error cargando datos del dashboard:', error);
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
    return new Date(dateString).toLocaleDateString('es-AR');
  };

  const handleAddSampleProducts = async () => {
    if (window.confirm('¿Quieres agregar productos de ejemplo? Esto añadirá 9 productos con imágenes a tu tienda.')) {
      setIsLoading(true);
      try {
        const success = await addSampleProducts();
        if (success) {
          alert('✅ ¡Productos de ejemplo agregados exitosamente!');
          await loadDashboardData(); // Recargar datos
        } else {
          alert('❌ Error agregando productos de ejemplo');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('❌ Error agregando productos de ejemplo');
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Panel de Administrador - TechStore</h1>
        <p>Gestiona productos y órdenes de la tienda</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon products">
            <Package />
          </div>
          <div className="stat-content">
            <h3>{stats.totalProducts}</h3>
            <p>Productos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orders">
            <ShoppingCart />
          </div>
          <div className="stat-content">
            <h3>{stats.totalOrders}</h3>
            <p>Órdenes</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">
            <TrendingUp />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(stats.totalRevenue)}</h3>
            <p>Ingresos Totales</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon low-stock">
            <Users />
          </div>
          <div className="stat-content">
            <h3>{stats.lowStockProducts}</h3>
            <p>Stock Bajo</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <button 
          className="action-button primary"
          onClick={() => setCurrentView('products')}
        >
          <Package />
          Gestionar Productos
        </button>
        <button 
          className="action-button secondary"
          onClick={() => setCurrentView('add-product')}
        >
          <Plus />
          Agregar Producto
        </button>
        <button 
          className="action-button tertiary"
          onClick={() => setCurrentView('orders')}
        >
          <ShoppingCart />
          Ver Órdenes
        </button>
        <button 
          className="action-button sample"
          onClick={handleAddSampleProducts}
        >
          <Download />
          Cargar Productos de Ejemplo
        </button>
      </div>

      <div className="recent-orders">
        <h2>Órdenes Recientes</h2>
        {recentOrders.length > 0 ? (
          <div className="orders-table">
            <div className="table-header">
              <span>ID</span>
              <span>Cliente</span>
              <span>Total</span>
              <span>Fecha</span>
            </div>
            {recentOrders.map(order => (
              <div key={order.id} className="table-row">
                <span className="order-id">#{order.id.slice(-6)}</span>
                <span>{order.buyer.name}</span>
                <span className="order-total">{formatCurrency(order.total)}</span>
                <span>{formatDate(order.date)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-orders">No hay órdenes recientes</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
