import React from "react";
import MovieCard from "./MovieCard";

export default function WatchList({ movies, watchlist, toggleWatchlist }) {
  return (
    <div>
      <h1>your WatchList</h1>
      <div className="watchlist">
        {watchlist.map((id) => {
          const movie = movies.find((movie) => movie.id === id);
          return <MovieCard key={id} movie={movie} toggleWatchlist={toggleWatchlist} isWatchlisted={true} />;
        })}
      </div>
    </div>
  );
}
