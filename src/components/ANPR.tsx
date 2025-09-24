import React, { useRef, useState, useEffect } from "react";
import { detectPlate } from "../utils/processPlate";

const ANPR: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [plateText, setPlateText] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Start Webcam using WebRTC
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((error) => console.error("Error accessing webcam:", error));
  }, []);

  // Capture image & process number plate
  const capture = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;

    // Draw frame from video
    ctx.drawImage(videoRef.current, 0, 0);

    // Convert canvas to image data
    const imageSrc = canvasRef.current.toDataURL("image/png");
    setCapturedImage(imageSrc);

    // Process number plate
    setLoading(true);
    const detectedText = await detectPlate(imageSrc);
    setPlateText(detectedText);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Automatic Number Plate Recognition</h2>

      {/* Webcam Video */}
      <div className="flex space-x-4">
        <video ref={videoRef} autoPlay className="border border-gray-400 rounded-lg w-64 h-48" />
        <canvas ref={canvasRef} style={{ display: "none" }} />

        {capturedImage && (
          <img src={capturedImage} alt="Captured" className="w-48 h-32 border border-gray-400" />
        )}
      </div>

      {/* Capture & Process Button */}
      <button
        onClick={capture}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        {loading ? "Processing..." : "Capture & Detect Plate"}
      </button>

      {/* Display Extracted Plate Number */}
      {plateText && (
        <div className="mt-4 p-2 bg-gray-200 text-black font-semibold rounded">
          Detected Plate: {plateText}
        </div>
      )}
    </div>
  );
};

export default ANPR;
