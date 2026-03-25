import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const bookings = useSelector((state) => state.bookings);

  return (
    <div className="header" style={{ padding: '20px 40px', background: '#333', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>TicketVerse</Link></h2>
      
      <nav className="nav-links" style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/movies" style={{ color: 'white', textDecoration: 'none' }}>Movies</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart</Link>
      </nav>

      <div className="header-actions">
        <div className="ticket-count" style={{ background: '#FF5E8E', padding: '5px 10px', borderRadius: '5px' }}>
          <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
            🎟️ Cart Items: {bookings.length}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;