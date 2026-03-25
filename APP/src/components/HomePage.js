import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="home-page" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '80vh',
      width: '100%',
      textAlign: 'center',
      padding: '40px'
    }}>
      <div className="hero" style={{ maxWidth: '800px', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Welcome to TicketVerse</h1>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px' }}>
          Your one-stop destination to book tickets for the latest blockbusters with ease. 
          Experience seamless navigation, exclusive discounts, and a state-of-the-art interface.
        </p>
        <Link to="/movies" style={{
          display: 'inline-block',
          background: '#FF5E8E',
          color: 'white',
          padding: '15px 30px',
          textDecoration: 'none',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          borderRadius: '8px',
          border: '2px solid #121212'
        }}>
          Browse Movies
        </Link>
      </div>
      <div className="features" style={{ display: 'flex', gap: '40px', marginTop: '40px' }}>
        <div className="feature-card" style={{ padding: '20px', border: '2px solid #121212', background: 'white', width: '250px' }}>
          <h3>⚡ Fast Booking</h3>
          <p>Book your favorite seats in a matter of seconds.</p>
        </div>
        <div className="feature-card" style={{ padding: '20px', border: '2px solid #121212', background: 'white', width: '250px' }}>
          <h3>💸 Exclusive Discounts</h3>
          <p>Get the best prices on premium movie experiences.</p>
        </div>
        <div className="feature-card" style={{ padding: '20px', border: '2px solid #121212', background: 'white', width: '250px' }}>
          <h3>🔒 Secure Cart</h3>
          <p>Your tickets are safely stored in our global Redux cart.</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
