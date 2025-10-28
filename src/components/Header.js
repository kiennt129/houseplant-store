import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const totalItems = useSelector(state => state.totalItems);

  return (
    <header
      style={{
        backgroundColor: '#2e7d32',
        color: '#fff',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <h2>🌿 Green Haven</h2>
      <nav>
        <Link to="/products" style={{ color: '#fff', marginRight: '20px' }}>Products</Link>
        <Link to="/cart" style={{ color: '#fff' }}>
          🛒 Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
}
