import { useRef, useState, useEffect } from "react";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

export default function ViolationDetection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [violations, setViolations] = useState<string[]>([]);

  useEffect(() => {
    // Load the COCO-SSD model
    cocoSsd.load().then((loadedModel) => {
      setModel(loadedModel);
      setupCamera();
    });
  }, []);

  const setupCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          if (canvasRef.current && videoRef.current) {
            canvasRef.current.width = videoRef.current.videoWidth;
            canvasRef.current.height = videoRef.current.videoHeight;
          }
        };
      }
    } catch (error) {
      console.error("Error accessing webcam:", error);
    }
  };

  useEffect(() => {
    const detectViolations = async () => {
      if (model && videoRef.current && canvasRef.current) {
        const predictions = await model.detect(videoRef.current);

        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);

        const detectedViolations: string[] = [];

        predictions.forEach((prediction) => {
          const [x, y, width, height] = prediction.bbox;
          const label = prediction.class;

          // Draw bounding box
          ctx.strokeStyle = "green";
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, width, height);
          ctx.fillStyle = "green";
          ctx.fillText(`${label}: ${Math.round(prediction.score * 100)}%`, x, y > 10 ? y - 5 : 10);

          // Violation Detection Logic
          if (label === "car" && y > (canvasRef.current?.height ?? 0) - 100) {
            detectedViolations.push("🚨 Lane Violation Detected!");
          }

          if (label === "person") {
            detectedViolations.push("⚠️ Pedestrian Detected!");
          }
        });

        setViolations(detectedViolations);
      }
    };

    const intervalId = setInterval(() => {
      detectViolations();
    }, 200);

    return () => clearInterval(intervalId);
  }, [model]);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-xl font-bold mb-4">🚦 Real-Time Traffic Violation Detection</h1>

      <video ref={videoRef} autoPlay style={{ display: "none" }} />
      <canvas ref={canvasRef} className="border border-gray-500" />

      <div className="mt-4 p-4 bg-gray-200 rounded">
        <h2 className="font-semibold">Violations Detected:</h2>
        {violations.length > 0 ? (
          violations.map((violation, index) => <p key={index} className="text-red-600">{violation}</p>)
        ) : (
          <p className="text-green-600">✅ No violations detected</p>
        )}
      </div>
    </div>
  );
}
