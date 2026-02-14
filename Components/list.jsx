export default function MovieList({ movies, onToggleWatched, onDelete }) {
  if (movies.length === 0) return <p>No movies to show</p>;

  return (
    <ul>
      {movies.map((movie, index) => (
        <li key={index} style={{ margin: "5px 0" }}>
          <span>
            {movie.title} ({movie.genre}) -{" "}
            {movie.watched ? "Watched" : "Unwatched"}
          </span>
          <button onClick={() => onToggleWatched(index)} style={{ padding: 3}}>
            Watched
          </button>
          <button onClick={() => onDelete(index)} style={{ padding: 3, }}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
