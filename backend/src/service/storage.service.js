import ImageKit from "imagekit";
import mongoose from "mongoose";
var imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGE_URL_ENDPOINT,
})

function uploadFile(file) {
  return new Promise((resolve, reject) => {
    imagekit.upload({
      file: file.buffer,
      fileName: new mongoose.Types.ObjectId().toString(),
      folder: "happy-audio"
    }, (err, result) => {
      if (err) {
        reject(err)
      } else {
        resolve(result)
      }
    })

  })
}
export default uploadFile;