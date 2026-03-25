import { useSelector, useDispatch } from 'react-redux';

function BookingCart() {
  const bookings = useSelector((state) => state.bookings);
  const dispatch = useDispatch();

  const totalAmount = bookings.reduce(
    (sum, movie) => sum + movie.price,
    0
  );

  return (
    <div className="cart">
      <div className="cart-header">
        <span className="cart-icon-bg"></span>
        <h2>Your Bookings</h2>
      </div>

      {bookings.length === 0 && <p className="empty-cart">No tickets booked yet. Go to Movies page to book some!</p>}

      {bookings.map((movie, index) => (
        <div key={index} className="cart-item">
          <div className="cart-item-info">
            <span className="cart-title">{movie.title}</span>
            <span className="cart-price">₹{movie.price}</span>
          </div>
          <button className="delete-btn" onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: index })}>✕</button>
        </div>
      ))}

      {bookings.length > 0 && (
        <div className="cart-total">
          <span>Total Amount:</span>
          <span>₹{totalAmount}</span>
        </div>
      )}
    </div>
  );
}

export default BookingCart;