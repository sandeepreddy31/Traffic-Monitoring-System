import { createWorker } from "tesseract.js";

const workerPromise = createWorker("eng"); // ✅ Corrected worker initialization

export const detectPlate = async (imageSrc: string): Promise<string | null> => {
  const img = new Image();
  img.src = imageSrc;

  return new Promise((resolve) => {
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        console.error("Canvas context not available");
        resolve(null);
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, img.width, img.height);

      try {
        const worker = await workerPromise;
        await worker.load();
        await worker.load();
        await worker.reinitialize('eng');
        const { data } = await worker.recognize(canvas);
        resolve(data.text.trim()); // Trim whitespace
      } catch (error) {
        console.error("OCR Processing Failed:", error);
        resolve(null);
      }
    };
  });
};
