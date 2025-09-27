import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../common/ItemCount';
import { useCart } from '../../context/CartContext';
import './ItemDetail.css';

const ItemDetail = ({ id, name, category, description, img, price, stock }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addItem } = useCart();

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    const item = { id, name, price, img };
    addItem(item, quantity);
  };

  return (
    <div className="item-detail">
      <div className="item-detail-image">
        <img src={img} alt={name} />
      </div>
      
      <div className="item-detail-info">
        <div className="item-detail-header">
          <h1>{name}</h1>
          <span className="item-category">{category}</span>
        </div>
        
        <p className="item-description">{description}</p>
        
        <div className="item-detail-price">
          <span className="price">${price.toLocaleString()}</span>
          <span className="stock-info">Stock disponible: {stock}</span>
        </div>
        
        <div className="item-detail-actions">
          {quantityAdded > 0 ? (
            <div className="added-to-cart">
              <p>¡Producto agregado al carrito!</p>
              <div className="action-buttons">
                <Link to="/cart" className="go-to-cart-btn">
                  Ir al Carrito
                </Link>
                <Link to="/" className="continue-shopping-btn">
                  Seguir Comprando
                </Link>
              </div>
            </div>
          ) : (
            <ItemCount 
              stock={stock} 
              initial={1} 
              onAdd={handleOnAdd}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;

