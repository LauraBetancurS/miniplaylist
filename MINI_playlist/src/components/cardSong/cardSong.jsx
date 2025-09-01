const CardSong = ({  song, onLike, onRemove }) => {
  return (
    <div className="component-cardsong">
      <img src={song.artworkUrl100} alt={song.trackName} />
      <h1>{song.trackName}</h1>
      <p>{song.artistName}</p>
     {onLike && <button onClick={() => onLike(song)}>Me gusta</button>}
{onRemove && <button onClick={() => onRemove(song)}>Quitar</button>}



    </div>
  );
};

export default CardSong;
