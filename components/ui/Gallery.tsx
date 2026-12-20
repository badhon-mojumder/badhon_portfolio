"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useBangla } from "./preferences";
import styles from "@/features/hero/PhotoCollage.module.css";

export function Gallery({ photos, children }: {
  photos: readonly { src: string; alt: string }[];
  children: (open: (index: number) => void) => ReactNode;
}) {
  const bn = useBangla();
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  function move(step: number) {
    setIndex(current => current === null ? null : (current + step + photos.length) % photos.length);
  }

  return (
    <>
      {children(setIndex)}
      <dialog ref={dialog} className={styles.viewer} aria-label={bn ? "ছবির গ্যালারি" : "Photo gallery"}
        onClose={() => setIndex(null)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onTouchStart={({ touches }) => {
          const touch = touches[0];
          start.current = touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}>
        <button className={styles.close} aria-label={bn ? "বন্ধ করুন" : "Close gallery"} onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {index !== null && (
          <Image key={index} src={photos[index].src} alt={photos[index].alt}
            width={1200} height={1200} unoptimized loading="eager" draggable={false} />
        )}
        <div className={styles.controls}>
          <button aria-label={bn ? "আগের ছবি" : "Previous photo"} onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{index !== null && `${index + 1} / ${photos.length}`}</span>
          <button aria-label={bn ? "পরের ছবি" : "Next photo"} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </>
  );
}
