import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css'; // optional

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1524594227084-df9a2c1a3f3e")',
      backgroundSize: 'cover',
      height: '100vh',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textShadow: '1px 1px 2px #000'
    }}>
      <h1>Green Haven</h1>
      <p>Your one-stop shop for beautiful, air-purifying houseplants.</p>
      <button
        onClick={() => navigate('/products')}
        style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}
      >
        Get Started
      </button>
    </div>
  );
}
