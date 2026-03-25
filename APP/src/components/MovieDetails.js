import React from 'react';
import { useParams } from 'react-router-dom';

const MOVIES_DATA = [
  { id: 1, title: "Avengers: Endgame", genre: "Action/Sci-Fi", price: 300, image: "/images/avengers.jpg", description: "The Avengers assemble once more..." },
  { id: 2, title: "The Batman", genre: "Action/Thriller", price: 250, image: "/images/batman.jpg", description: "Vengeance becomes Gotham's protector..." },
  { id: 3, title: "Spider-Man: Into the Spider-Verse", genre: "Animation/Action", price: 220, image: "/images/spiderman.jpg", description: "Anyone can wear the mask..." },
  { id: 4, title: "Dune: Part Two", genre: "Sci-Fi/Adventure", price: 350, image: "/images/dune.jpg", description: "Paul Atreides unites with Chani..." },
  { id: 5, title: "Oppenheimer", genre: "Drama/History", price: 300, image: "/images/oppenheimer.jpg", description: "The story of the atomic bomb..." }
];

function MovieDetails() {
  const { id } = useParams();
  
  const movie = MOVIES_DATA.find(m => m.id === parseInt(id));

  if (!movie) {
    return <h2>Movie not found!</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{movie.title}</h1>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Price:</strong> ₹{movie.price}</p>
      <p><strong>Description:</strong> {movie.description}</p>
      <p style={{ marginTop: '20px', color: 'gray' }}>
        <em>This page demonstrates Path Parameters using <code>useParams()</code> (You requested Product ID: {id})</em>
      </p>
    </div>
  );
}

export default MovieDetails;
