"use client";

import { useState } from "react";

export default function ImageUpload() {

  const [image, setImage] = useState<string | null>(null);

  const handleImage = (e: any) => {

    const file = e.target.files[0];

    if (!file) return;

    setImage(URL.createObjectURL(file));

  };

  return (

    <div className="mt-6">

      <label className="block text-lg font-semibold mb-3">

        🖼 Upload Infrastructure Image

      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {image && (

        <img
          src={image}
          alt="preview"
          className="mt-6 rounded-xl shadow-lg max-h-80"
        />

      )}

    </div>

  );

}