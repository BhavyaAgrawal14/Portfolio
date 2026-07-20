import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef } from "react";

import { pixelate } from "@/lib/pixelate";

type PixelatedImageProps = {
  src: string;
  alt: string;
  pixelation: MotionValue<number>;
};

export function PixelatedImage({
  src,
  alt,
  pixelation,
}: PixelatedImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const render = () => {
    if (!canvasRef.current || !imageRef.current) return;

    pixelate(
      imageRef.current,
      canvasRef.current,
      pixelation.get()
    );
  };

  useEffect(() => {
    const image = imageRef.current;

    if (!image) return;

    if (image.complete) {
      render();
    } else {
      image.onload = render;
    }
  }, []);

  useMotionValueEvent(pixelation, "change", render);

  return (
    <>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="hidden"
      />

      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
      />
    </>
  );
}