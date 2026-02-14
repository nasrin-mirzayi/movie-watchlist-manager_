
import { useState } from "react";
import Form from '../Components/main';
import Filter from '../Components/filter';
import MovieList from "../Components/list";
import './App.css';
import Summary from "../Components/summary";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("all");

  const addMovie = (movie) => setMovies((prev) => [...prev, movie]);
  const deleteMovie = (index) => setMovies((prev) => prev.filter((_, i) => i !== index));
  const toggleWatched = (index) =>
    setMovies((prev) =>
      prev.map((movie, i) =>
        i === index ? { ...movie, watched: !movie.watched } : movie
      )
    );

  const filteredMovies = movies.filter((movie) => {
    if (filter === "all") return true;
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  return (
<>
   <div className='intro'>
      <h2>Movie Watchlist<br/> Manager</h2>
      <p> Nasrin Mirzayi</p> </div>

      <div className="row">
      <Form onAddMovie={addMovie} />
      
       </div>

       <div className="style">
      <Filter filter={filter} setFilter={setFilter} />
      </div>

      <div className="style2">
      <MovieList movies={filteredMovies} onToggleWatched={toggleWatched} onDelete={deleteMovie} />
    </div>


    <div>
      <Summary movies={movies} />
    </div>
    
    </>
  );
}

