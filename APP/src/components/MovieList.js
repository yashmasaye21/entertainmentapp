import MovieCard from "./MovieCard";

function MovieList({ movies, addBooking }) {
  return (
    <div className="movie-list-section">
      <h2 className="section-title">Now Showing</h2>
      <div className="movie-container">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieList;