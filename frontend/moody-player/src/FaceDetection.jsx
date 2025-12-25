import React, { useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from 'axios';
export default function FaceDetection({setSongs}) {
  const videoRef = useRef();
  const canvasRef = useRef();
  const modelsLoadedRef = useRef(false);
  const [mood, setMood] = useState('');

  const loadModels = async () => {
    if (modelsLoadedRef.current) return;
    const MODEL_URL = '/models';
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    modelsLoadedRef.current = true;
    alert('Models Loaded! Click Start to begin detection.');
  };

  const startVideoAndDetect = async () => {
    await loadModels();

    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        videoRef.current.srcObject = stream;
        videoRef.current.play();

        videoRef.current.addEventListener('loadedmetadata', () => {
          // Set canvas size after video metadata is loaded
          canvasRef.current.width = videoRef.current.videoWidth;
          canvasRef.current.height = videoRef.current.videoHeight;

          const displaySize = { 
            width: videoRef.current.videoWidth, 
            height: videoRef.current.videoHeight 
          };
          faceapi.matchDimensions(canvasRef.current, displaySize);

          const detectLoop = async () => {
            const detections = await faceapi
              .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
              .withFaceExpressions();

            const resizedDetections = faceapi.resizeResults(detections, displaySize);

            const ctx = canvasRef.current.getContext('2d');
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

            faceapi.draw.drawDetections(ctx, resizedDetections);
            faceapi.draw.drawFaceExpressions(ctx, resizedDetections);

            if (detections.length > 0) {
              const expressions = detections[0].expressions;
              const maxValue = Math.max(...Object.values(expressions));
              const dominantExpression = Object.keys(expressions).find(key => expressions[key] === maxValue);
              setMood(dominantExpression);
            } else {
              setMood('');
            }

            requestAnimationFrame(detectLoop);
          };

          detectLoop();
        });
      })
      .catch(console.error);
      
  };
  
React.useEffect(() => {
    if (mood) {
      checkmoods();
    }
  }, [mood]);

const checkmoods=()=>{
  axios.get(`http://localhost:3000/songs?mood=${ mood}`)
    .then(response => {
      console.log(response.data)
      setSongs(response.data.songs);
    })
    .catch(error => {
      console.error('Error fetching songs:', error);
    });

}
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Current Mood: {mood ? mood.toUpperCase() : "..."}</h1>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <video ref={videoRef} autoPlay muted />
        <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0 }} />
      </div>
      <br />
      <button onClick={startVideoAndDetect} style={{ marginTop: '10px', padding: '10px 20px' }}>
        Start Detection
      </button>
    </div>
  );
}
