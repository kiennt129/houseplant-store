import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { cart, totalItems, totalPrice } = useSelector(state => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div style={{ padding: '20px' }}>
        <h2>Shopping Cart</h2>
        <p>Total items: {totalItems}</p>
        <p>Total cost: ${totalPrice}</p>

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map(p => (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
            <img src={p.img} alt={p.name} width="80" height="80" />
            <div style={{ marginLeft: '10px' }}>
              <h4>{p.name}</h4>
              <p>${p.price}</p>
              <p>Quantity: {p.quantity}</p>
              <button onClick={() => dispatch({ type: 'INCREASE', payload: p.id })}>+</button>
              <button onClick={() => dispatch({ type: 'DECREASE', payload: p.id })}>-</button>
              <button onClick={() => dispatch({ type: 'DELETE', payload: p.id })}>Delete</button>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <button onClick={() => alert('Coming Soon!')}>Checkout</button>
            <button onClick={() => navigate('/products')} style={{ marginLeft: '10px' }}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
