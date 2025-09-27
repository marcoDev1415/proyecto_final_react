import React, { useState } from 'react';
import AdminDashboard from './AdminDashboard';
import ProductForm from './ProductForm';
import ProductsManager from './ProductsManager';
import OrdersManager from './OrdersManager';
import { ArrowLeft } from 'lucide-react';
import './AdminPanel.css';

const AdminPanel = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingProduct, setEditingProduct] = useState(null);

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setCurrentView('edit-product');
  };

  const handleProductSaved = () => {
    setEditingProduct(null);
    setCurrentView('products');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <AdminDashboard setCurrentView={setCurrentView} />;
      
      case 'products':
        return (
          <ProductsManager 
            onEditProduct={handleEditProduct}
            onAddProduct={() => setCurrentView('add-product')}
          />
        );
      
      case 'add-product':
        return (
          <ProductForm 
            onSave={handleProductSaved}
            onCancel={() => setCurrentView('products')}
          />
        );
      
      case 'edit-product':
        return (
          <ProductForm 
            product={editingProduct}
            onSave={handleProductSaved}
            onCancel={() => setCurrentView('products')}
          />
        );
      
      case 'orders':
        return <OrdersManager />;
      
      default:
        return <AdminDashboard setCurrentView={setCurrentView} />;
    }
  };

  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard';
      case 'products':
        return 'Gestión de Productos';
      case 'add-product':
        return 'Agregar Producto';
      case 'edit-product':
        return 'Editar Producto';
      case 'orders':
        return 'Gestión de Órdenes';
      default:
        return 'Panel de Administrador';
    }
  };

  return (
    <div className="admin-panel">
      {currentView !== 'dashboard' && (
        <div className="admin-nav">
          <button 
            className="nav-back-button"
            onClick={() => setCurrentView('dashboard')}
          >
            <ArrowLeft />
            Volver al Dashboard
          </button>
          <h1 className="view-title">{getViewTitle()}</h1>
        </div>
      )}
      
      <div className="admin-content">
        {renderCurrentView()}
      </div>
    </div>
  );
};

export default AdminPanel;
