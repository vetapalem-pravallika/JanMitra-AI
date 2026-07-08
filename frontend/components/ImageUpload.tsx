"use client";

import { useRef, useState } from "react";

export default function ImageUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setFileName(file.name);
    setImage(URL.createObjectURL(file));
  };

  return (
    <div className="mt-6">

      <h3 className="text-lg font-semibold mb-3">
        🖼 Upload Infrastructure Image
      </h3>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImage}
        className="hidden"
      />

      <button
        type="button"
        onClick={openFilePicker}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl"
      >
        📁 Choose Image
      </button>

      {fileName && (
        <p className="mt-3 text-green-700 font-medium">
          ✅ {fileName}
        </p>
      )}

      {image && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={image}
          alt="Preview"
          className="mt-4 rounded-xl shadow-lg w-full max-w-md"
        />
      )}

    </div>
  );
}