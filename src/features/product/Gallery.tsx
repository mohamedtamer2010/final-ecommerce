"use client";

import { useState } from "react";

const Gallery = ({ product, off }: any) => {
  const pictures = product.images?.length ? product.images : [product.imageCover];
  const [picked, setPicked] = useState(null);
  const main = picked ?? product.imageCover;

  return (
    <div>
      <div className="relative bg-white rounded-2xl border border-gray-100 p-6 flex items-center justify-center h-[420px]">
        {off > 0 && <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">-{off}%</span>}
        <img src={main} alt={product.title} className="max-h-full max-w-full object-contain" />
      </div>
      <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
        {pictures.map((src) => (
          <button key={src} onClick={() => setPicked(src)} className={`w-[80px] h-[80px] shrink-0 rounded-xl border-2 bg-white p-1 cursor-pointer transition ${main === src ? "border-brand" : "border-gray-100 hover:border-gray-300"}`}>
            <img src={src} alt="" className="w-full h-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
