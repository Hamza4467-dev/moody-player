import React from "react";
import FaceDetection from "./FaceDetection";
import MoodSongs from "./Songs";
import { useState } from "react";


function App() {
   const[songs,setSongs]=useState([

    
  
  ])
  return (
    <div className="App">
      <FaceDetection  setSongs={setSongs}/>
      <MoodSongs songs={songs}/>
    </div>
  );
}

export default App;
