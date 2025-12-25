import express from "express";
const router = express.Router();
import multer from "multer";
import songModel from "../models/song.model.js";
const upload = multer({
  storage: multer.
    memoryStorage()
});
import uploadFile from "../service/storage.service.js";

router.post("/songs", upload.single("audioUrl"), async (req, res) => {
  console.log(req.body)
  console.log(req.file)
  const fileData = await uploadFile(req.file)
  console.log(fileData)
  const song = await songModel.create({
    title: req.body.title,
    artist: req.body.artist,
    audioUrl: fileData.url,
    mood: req.body.mood
  })
  res.json({
    message: "Song uploaded successfully",
    song: song
  })


})

router.get("/songs", async (req, res) => {
  const { mood } = req.query;

  const songs = await songModel.find({
    mood: mood
  })
  res.status(200).json({
    message: "Songs fetched successfully",
    songs
  })
})

export default router;