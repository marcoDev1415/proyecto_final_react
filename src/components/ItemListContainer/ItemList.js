import React from 'react';
import Item from './Item';
import './ItemList.css';

const ItemList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No se encontraron productos</h3>
        <p>Intenta con otra categoría o vuelve más tarde.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {products.map(product => (
        <Item 
          key={product.id}
          id={product.id}
          name={product.name}
          img={product.img}
          price={product.price}
          stock={product.stock}
        />
      ))}
    </div>
  );
};

export default ItemList;

