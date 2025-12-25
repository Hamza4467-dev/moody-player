import mongoose from "mongoose";
const songSchema = new mongoose.Schema({
  title: String,
  artist: String,
  audioUrl: String,
  mood: String,

})
const Song = mongoose.model("Song", songSchema);
export default Song;