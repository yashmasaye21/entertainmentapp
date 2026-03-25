import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <div className="movie-card" style={{ border: '2px solid #121212', padding: '15px', width: '250px', backgroundColor: 'white' }}>
      <div className="movie-image-container">
        <img src={movie.image} alt={movie.title} className="movie-image" style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover' }} />
      </div>
      <div className="movie-info">
        <h3><Link to={`/movie/${movie.id}`}>{movie.title}</Link></h3>
        <p className="movie-genre">{movie.genre}</p>
        <p className="movie-price">₹{movie.price} per ticket</p>

        <button className="btn book-btn" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: movie })}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default MovieCard;