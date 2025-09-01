import CardSongList from "./components/cardSongList/cardSongList.jsx";
import { useState, useEffect } from "react";

function App() {
  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState("");
  const [likedSongs, setLikedSongs] = useState([]);


function handleRemoveFavorite(song) {
  // Crea un nuevo arreglo SIN la canción cuyo trackId coincide
  setLikedSongs((prev) => prev.filter((s) => s.trackId !== song.trackId));
}







  function handleLike(song) {
    // 1) Agregar a favoritos
    setLikedSongs((prev) => [...prev, song]);

    // 2) Quitar de la lista principal
    setSongs((prev) => prev.filter((s) => s.trackId !== song.trackId));
  }

  const filteredSongs = songs.filter((song) =>
    song.trackName.toLowerCase().includes(search.toLowerCase())
  );
  console.log(filteredSongs);

  useEffect(() => {
    fetch("https://itunes.apple.com/search?term=12&entity=song&limit=12")
      .then((res) => res.json()) // convertir a JSON
      .then((data) => {
        setSongs(data.results); // actualizar el estado con los resultados
      })
      .catch((error) => {
        console.error("Error fetching songs:", error); // manejar errores
      });
  }, []);

  return (
    <div>
      <header></header>
      <main>
        <input
          type="text"
          placeholder="Buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <CardSongList songs={filteredSongs} onLike={handleLike} />
       

        {likedSongs.length > 0 && (
          <>
            <h1>LIKED SONGS</h1>
            <CardSongList songs={likedSongs} onRemove={handleRemoveFavorite} />

          </>
        )}
      </main>
    </div>
  );
}

export default App;
