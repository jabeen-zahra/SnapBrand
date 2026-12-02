import React, { useEffect, useRef, useState } from "react";
import {
  Design,
  ensureFonts,
  loadImage,
  paintDesign,
  photoBucket,
  photoUrl,
} from "../../lib/renderer";

interface DesignCanvasProps {
  design: Design;
  /** pixel width the canvas is rasterised at (CSS size always fills its parent) */
  res?: number;
  /** wait until scrolled into view before loading the photo */
  lazy?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** One renderer for every preview: thumbnails, hero cards and the studio all use this. */
export const DesignCanvas: React.FC<DesignCanvasProps> = ({
  design,
  res = 640,
  lazy = true,
  className,
  style,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(!lazy);

  useEffect(() => {
    if (!lazy || visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, visible]);

  const key = JSON.stringify(design);
  useEffect(() => {
    if (!visible) return;
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    const scale = res / design.width;
    canvas.width = Math.round(design.width * scale);
    canvas.height = Math.round(design.height * scale);

    const paint = (img: HTMLImageElement | null) => {
      if (cancelled) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, design.width, design.height);
      paintDesign(ctx, design, img, scale);
    };

    ensureFonts().then(async () => {
      if (cancelled) return;
      paint(null);
      if (design.photo) {
        const img = await loadImage(
          photoUrl(design.photo, photoBucket(res * 1.1)),
        );
        paint(img);
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, res, visible]);

  return (
    <canvas
      ref={ref}
      className={className}
      style={{
        width: "100%",
        aspectRatio: `${design.width} / ${design.height}`,
        display: "block",
        ...style,
      }}
    />
  );
};
