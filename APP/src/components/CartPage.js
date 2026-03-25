import React from 'react';
import BookingCart from './BookingCart';

function CartPage() {
  return (
    <div className="cart-page" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'flex-start',
      paddingTop: '50px',
      minHeight: '80vh',
      width: '100%'
    }}>
      <div style={{ background: 'white', border: '2px solid #121212', borderRadius: '8px' }}>
        <BookingCart />
      </div>
    </div>
  );
}

export default CartPage;
