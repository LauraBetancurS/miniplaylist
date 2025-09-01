import CardSong from "./../cardSong/cardSong.jsx";

const cardSongList = ({  songs, onLike, onRemove }) => {
  return (
    <div>
      {songs.map((song) => (
        <CardSong song={song} key={song.trackId} onLike={onLike} onRemove={onRemove} />

      ))}
    </div>
  );
};

export default cardSongList;