import { useEffect, useState } from "react";
import { ImageUp } from "lucide-react";
import { Button } from "./Button";
import type { Page } from "../types/navigation";
import { LoaderCircle } from "lucide-react";

import { analyzePlant } from "../api/plant";
import type { PlantAnalysis } from "../types/chat";
import { ApiError } from "../api/api";

type UploadImageProps = {
  setPage: (page: Page) => void;
  setPlant: (plant: PlantAnalysis) => void;
  setImage: (image: string) => void;
  setError: (error: boolean) => void;
  setErrorMessage: (errorMessage: string) => void;
  setErrorAction: (errorAction: string) => void;
};

export function UploadImage({
  setPage,
  setPlant,
  setImage,
  setError,
  setErrorMessage,
  setErrorAction,
}: UploadImageProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /* function convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          setErrorMessage("This image could not be sent to AI.vy.");
          setErrorAction("Please, upload another image.");
          setError(true);
          reject(new Error("Failed to convert image to Base64"));
        }
      };

      reader.onerror = () => reject(reader.error);
    });
  } */

  function convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        const MAX_SIZE = 1024;

        let width = img.width;
        let height = img.height;

        if (width > height && width > MAX_SIZE) {
          height = Math.round((height * MAX_SIZE) / width);
          width = MAX_SIZE;
        } else if (height > MAX_SIZE) {
          width = Math.round((width * MAX_SIZE) / height);
          height = MAX_SIZE;
        }

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error("Could not process image"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        const base64 = canvas.toDataURL("image/jpeg", 0.8);

        URL.revokeObjectURL(url);

        resolve(base64);
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Could not load image"));
      };

      img.src = url;
    });
  }

  // Generate and clean up the image preview URL
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
    }
  }

  const sendImage = async () => {
    if (!imageFile) return;

    setLoading(true);

    try {
      const base64 = await convertToBase64(imageFile);

      const plant = await analyzePlant(base64);

      setPlant(plant);
      setImage(base64);

      setPage("chat");
    } catch (error) {
      console.error("Não foi possível analisar a imagem:", error);

      if (error instanceof ApiError) {
        if (error.status >= 500 || error.status === 429) {
          setErrorMessage("AI·vy is not available right now.");
          setErrorAction("Please, try again later.");
        } else {
          setErrorMessage(
            "AI·vy could not identify a plant in the sent image.",
          );
          setErrorAction("Please, upload another image.");
        }
      } else {
        setErrorMessage("Something went wrong while contacting AI·vy.");

        setErrorAction("Please, try again later.");
      }

      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="
        flex h-full flex-1
        w-full lg:w-1/2
        flex-col items-center justify-center
        gap-5 lg:gap-8
        px-5 py-2 lg:py-12
        lg:bg-mint
      "
    >
      {/* Upload area */}
      <label
        htmlFor="plant-image"
        className="
          flex h-50 lg:h-80
          w-full max-w-xs lg:max-w-sm
          cursor-pointer flex-col items-center justify-center
          gap-2 rounded-3xl border-3 border-dashed border-forest
          bg-mint/40 p-3 text-center
          transition-colors hover:bg-mint/60
          lg:bg-cream/65 lg:hover:bg-cream
        "
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt="Selected plant"
              className="max-h-full min-h-0 w-full flex-1 rounded-xl object-contain"
            />
            <p className="shrink-0 text-sm font-sans text-heading">
              Click to change image
            </p>
          </>
        ) : (
          <>
            <ImageUp
              className="size-24 shrink-0 text-forest"
              strokeWidth={1.2}
            />

            <p className="text-xl font-sans text-heading">
              Upload a picture of your plant
            </p>
          </>
        )}

        <input
          id="plant-image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
      </label>

      <Button onClick={sendImage} size="lg" disabled={!imageFile}>
        {loading ? (
          <>
            <LoaderCircle className="animate-spin" size={20} />
            <span>Analyzing...</span>
          </>
        ) : (
          "Let's begin"
        )}
      </Button>
    </section>
  );
}
