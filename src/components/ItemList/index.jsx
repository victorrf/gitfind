import React from 'react'
import './styles.css';

function ItemList({ tittle, description, link }) {
  return (
    <div className='item-list'>
        <strong>{tittle}</strong>
        <p>{description}</p>
        <a href={link} target="_blank" rel="noopener noreferrer">Ver Repositório</a>
        <hr />
    </div>
  );
};

export default ItemList;