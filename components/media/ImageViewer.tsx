'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Language } from '@/context/LanguageContext';
import styles from './ImageViewer.module.css';

export interface ViewerImage { id: string; src: string; thumbnail: string; caption: string; kind: string }

export default function ImageViewer({ images, activeIndex, onChange, onClose, title, language }: {
  images: ViewerImage[];
  activeIndex: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
  title: string;
  language: Language;
}) {
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const thumbnailRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);
  const open = activeIndex !== null;
  const photo = activeIndex === null ? null : images[activeIndex];
  const fr = language === 'fr';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (open) thumbnailRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [activeIndex, open]);

  function select(index: number) {
    setZoomed(false);
    viewportRef.current?.scrollTo(0, 0);
    onChange((index + images.length) % images.length);
  }

  function keyboard(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Tab') {
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select((activeIndex ?? 0) + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }

  function zoom() {
    setZoomed(!zoomed);
    requestAnimationFrame(() => {
      const viewport = viewportRef.current;
      if (viewport) viewport.scrollTo(zoomed ? 0 : (viewport.scrollWidth - viewport.clientWidth) / 2, zoomed ? 0 : (viewport.scrollHeight - viewport.clientHeight) / 2);
    });
  }

  function touchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const point = event.changedTouches[0];
    if (!start || !point) return;
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      lastSwipe.current = Date.now();
      select((activeIndex ?? 0) + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.viewer} aria-labelledby="project-viewer-title" onKeyDown={keyboard} onClose={() => { setZoomed(false); onClose(); }}>
      {photo && (
        <>
          <header className={styles.header}>
            <div><p>{title}</p><h2 id="project-viewer-title" aria-live="polite">{photo.caption}</h2></div>
            <div className={styles.tools}>
              <button type="button" onClick={zoom} aria-label={zoomed ? (fr ? 'Réduire l’image' : 'Zoom out') : (fr ? 'Agrandir l’image' : 'Zoom in')} aria-pressed={zoomed} data-viewer-action="zoom">{zoomed ? <ZoomOut size={21} /> : <ZoomIn size={21} />}</button>
              <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()} aria-label={fr ? 'Fermer la galerie' : 'Close gallery'} data-viewer-action="close"><X size={23} /></button>
            </div>
          </header>
          <div className={styles.stage}>
            <button type="button" onClick={() => select((activeIndex ?? 0) - 1)} className={styles.arrow} disabled={images.length < 2} aria-label={fr ? 'Image précédente' : 'Previous image'} data-viewer-action="previous"><ArrowLeft size={23} /></button>
            <div ref={viewportRef} className={`${styles.viewport} ${zoomed ? styles.zoomViewport : ''}`} onTouchStart={event => { touchStart.current = !zoomed && event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }} onTouchEnd={touchEnd} onTouchCancel={() => { touchStart.current = null; }}>
              <button type="button" onClick={() => { if (Date.now() - lastSwipe.current > 350) zoom(); }} className={`${styles.canvas} ${zoomed ? styles.zoomCanvas : ''}`} aria-label={zoomed ? (fr ? 'Réduire l’image' : 'Zoom out') : (fr ? 'Agrandir l’image' : 'Zoom in')} aria-pressed={zoomed}>
                <Image src={photo.src} alt={photo.caption} fill sizes="100vw" loading="eager" className={styles.photo} />
              </button>
            </div>
            <button type="button" onClick={() => select((activeIndex ?? 0) + 1)} className={styles.arrow} disabled={images.length < 2} aria-label={fr ? 'Image suivante' : 'Next image'} data-viewer-action="next"><ArrowRight size={23} /></button>
          </div>
          <div className={styles.caption}><p>{photo.kind}</p><span role="status">{String((activeIndex ?? 0) + 1).padStart(2, '0')} <span>/ {String(images.length).padStart(2, '0')}</span></span></div>
          <div className={styles.bottom}>
            <div className={styles.thumbnails} role="group" aria-label={fr ? 'Choisir une image' : 'Choose an image'}>
              {images.map((image, index) => <button ref={index === activeIndex ? thumbnailRef : undefined} key={image.id} type="button" onClick={() => select(index)} aria-label={image.caption} aria-pressed={index === activeIndex} data-viewer-thumbnail={index}><Image src={image.thumbnail} alt="" fill sizes="64px" className={styles.thumbnailImage} /></button>)}
            </div>
            <p className={styles.hint}>{fr ? 'Flèches ou balayage pour naviguer · Échap pour fermer' : 'Arrow keys or swipe to browse · Escape to close'}</p>
          </div>
        </>
      )}
    </dialog>
  );
}
