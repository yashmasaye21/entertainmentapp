import React from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieList from './MovieList';

const MOVIES_DATA = [
  { id: 1, title: "Avengers: Endgame", genre: "Action/Sci-Fi", price: 300, image: "https://image.tmdb.org/t/p/w500/or06DP3rTePeXIpzRvAxv3zaqcZ.jpg" },
  { id: 2, title: "The Batman", genre: "Action/Thriller", price: 250, image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { id: 3, title: "Spider-Man: Into the Spider-Verse", genre: "Animation/Action", price: 220, image: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg" },
  { id: 4, title: "Dune: Part Two", genre: "Sci-Fi/Adventure", price: 350, image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2IGpbRXYS.jpg" },
  { id: 5, title: "Oppenheimer", genre: "Drama/History", price: 300, image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" }
];

function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const filteredMovies = MOVIES_DATA.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="movies-page" style={{ padding: '20px' }}>
      <div className="movies-header">
        <h1>Available Movies</h1>
        <input 
          type="text" 
          placeholder="Search movies by name..." 
          value={query}
          onChange={(e) => setSearchParams({ query: e.target.value })}
          style={{ padding: '10px', width: '300px', marginBottom: '20px' }}
        />
      </div>
      
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default MoviesPage;
