import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar/NavBar';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';
import Cart from './components/Cart/Cart';
import CheckoutForm from './components/CheckoutForm/CheckoutForm';
import AdminPanel from './components/Admin/AdminPanel';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <CartProvider>
          <Routes>
            {/* Ruta del panel de administrador (sin NavBar) */}
            <Route 
              path="/admin/*" 
              element={<AdminPanel />} 
            />
            
            {/* Rutas de la tienda (con NavBar) */}
            <Route 
              path="/*" 
              element={
                <>
                  <NavBar />
                  <Routes>
                    <Route 
                      path="/" 
                      element={<ItemListContainer greeting="¡Bienvenido a TechStore!" />} 
                    />
                    <Route 
                      path="/category/:categoryId" 
                      element={<ItemListContainer greeting="Productos por categoría" />} 
                    />
                    <Route 
                      path="/item/:itemId" 
                      element={<ItemDetailContainer />} 
                    />
                    <Route 
                      path="/cart" 
                      element={<Cart />} 
                    />
                    <Route 
                      path="/checkout" 
                      element={<CheckoutForm />} 
                    />
                  </Routes>
                </>
              } 
            />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
