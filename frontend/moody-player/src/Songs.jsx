import React from "react";
import { useState } from "react";
const MoodSongs = ({ songs }) => {
  console.log("songs datta", songs);

  if (!songs || songs.length === 0) {
    return <div className="no-data">No songs found for this mood</div>;
  }

  return (
    <>
      <div className="show-data">
        {songs.map((song, index) => {
          return (
            <div key={song._id || index} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
              <h3>{song.title}</h3>
              <p>Artist: {song.artist}</p>
              <audio controls src={song.audioUrl} autoPlay muted controlsList="nodownload">
                Your browser does not support the audio element.
              </audio>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default MoodSongs

