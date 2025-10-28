import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { plants } from '../data/plants';
import Header from '../components/Header';

export default function ProductPage() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const handleAdd = (plant) => {
    dispatch({ type: 'ADD_TO_CART', payload: plant });
  };

  return (
    <>
      <Header />
      <h2 style={{ textAlign: 'center', marginTop: '20px' }}>Our Plants</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {plants.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: '8px', margin: '10px', padding: '10px', width: '200px', textAlign: 'center' }}>
            <img src={p.img} alt={p.name} width="150" height="150" />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button
              onClick={() => handleAdd(p)}
              disabled={cart.some(item => item.id === p.id)}
            >
              {cart.some(item => item.id === p.id) ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
