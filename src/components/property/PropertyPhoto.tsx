import { useState } from "react";

/** Displays a property photo with a clean fallback box when image loading fails. */
export default function PropertyPhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState("");

  if (failed === src) {
    return (
      <div
        role="img"
        aria-label={`${alt}: foto tidak tersedia`}
        className="grid h-full min-h-36 place-items-center rounded-lg bg-blue-50 px-4 text-center text-sm font-semibold text-blue-900"
      >
        Foto properti tidak tersedia
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(src)} />;
}
