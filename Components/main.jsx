
import { useState } from "react";

export default function Form({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    const cleanTitle = title.trim();
    if (!cleanTitle) return setError("Title is required");
    if (!genre) return setError("Genre is required");

    setError("");
    onAddMovie({ title: cleanTitle, genre, watched: false });
    setTitle("");
    setGenre("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Select genre</option>
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
        <option value="Horror">Horror</option>
        <option value="Drama">Drama</option>
      </select>

      {error && <p style={{ color: "red" }}>{error}</p>}
       <button onClick={handleSubmit}>Add Movie</button>
     
    </div>
  );
}
