function GenreFilter({ genres, selectedGenre, onGenreChange }) {
  return (
    <div className="genre-control">
      <label htmlFor="genre">Genre</label>
      <select
        id="genre"
        value={selectedGenre}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default GenreFilter;