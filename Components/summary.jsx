export default function Summary({ movies }) {
  const total = movies.length;
  const watchedCount = movies.filter(movie => movie.watched).length;
  const unwatchedCount = total - watchedCount;

   if (total > 10 ) return <p>you watched a lot 😄</p>;

  return (
    <div>
      <h3>Summary</h3>
      <p>Total Movies: {total}</p>
      <p>Watched: {watchedCount}</p>
      <p>Unwatched: {unwatchedCount}</p>
    </div>
  );
}
