import React from 'react';
import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ id, name, img, price, stock }) => {
  return (
    <div className="item-card">
      <div className="item-image-container">
        <img src={img} alt={name} className="item-image" />
        {stock === 0 && <div className="out-of-stock-overlay">Sin Stock</div>}
      </div>
      
      <div className="item-content">
        <h3 className="item-name">{name}</h3>
        <p className="item-price">${price.toLocaleString()}</p>
        <p className="item-stock">Stock: {stock}</p>
        
        <Link to={`/item/${id}`} className="item-detail-btn">
          Ver Detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;

