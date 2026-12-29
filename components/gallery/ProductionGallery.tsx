'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Expand, MapPin, Plus, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { productionCategories, productionPhotos, type ProductionCategory } from '@/lib/production-gallery';
import styles from './ProductionGallery.module.css';

const copy = {
  fr: {
    home: 'Accueil', title: 'Galerie de production', eyebrow: 'Au cœur de notre production',
    heading: 'La précision', accent: 'prend forme.',
    introduction: 'Du passage du métal dans les machines à l’assemblage des structures, découvrez notre univers de fabrication en images.',
    location: 'Douala, Cameroun', explore: 'Explorer la galerie', heroCaption: 'Dans les coulisses de l’atelier',
    open: 'Ouvrir l’image', fullScreen: 'Explorer en plein écran', collection: 'La production, en images.',
    collectionDescription: 'Choisissez un thème, puis ouvrez une image pour l’observer de plus près.',
    all: 'Toutes les images', filters: 'Filtrer les images par thème', image: 'image', images: 'images',
    previous: 'Image précédente', next: 'Image suivante', close: 'Fermer la visionneuse',
    zoomIn: 'Agrandir l’image', zoomOut: 'Réduire l’image', viewer: 'Visionneuse de la galerie',
    instructions: 'Flèches ou balayage pour naviguer · Échap pour fermer', thumbnails: 'Choisir une image',
    end: 'Du savoir-faire aux solutions.', products: 'Découvrir nos produits',
  },
  en: {
    home: 'Home', title: 'Production gallery', eyebrow: 'Inside our production',
    heading: 'Where precision', accent: 'takes shape.',
    introduction: 'From metal moving through the machines to frames coming together, explore our world of manufacturing through images.',
    location: 'Douala, Cameroon', explore: 'Explore the gallery', heroCaption: 'Behind the workshop doors',
    open: 'Open image', fullScreen: 'Explore in full screen', collection: 'Production, in pictures.',
    collectionDescription: 'Choose a theme, then open an image for a closer look.',
    all: 'All images', filters: 'Filter images by theme', image: 'image', images: 'images',
    previous: 'Previous image', next: 'Next image', close: 'Close image viewer',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', viewer: 'Gallery image viewer',
    instructions: 'Arrow keys or swipe to browse · Escape to close', thumbnails: 'Choose an image',
    end: 'From expertise to solutions.', products: 'Explore our products',
  },
};

export default function ProductionGallery() {
  const { language } = useLanguage();
  const text = copy[language];
  const [category, setCategory] = useState<ProductionCategory | 'all'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const activeThumbnailRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);
  const photos = productionPhotos.filter(photo => category === 'all' || photo.category === category);
  const activeIndex = photos.findIndex(photo => photo.id === activeId);
  const activePhoto = photos[activeIndex];
  const viewerOpen = activeId !== null;
  const hero = productionPhotos[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!viewerOpen || !dialog) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [viewerOpen]);

  useEffect(() => {
    if (viewerOpen) activeThumbnailRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [activeId, viewerOpen]);

  function showPhoto(id: string) {
    if (!photos.some(photo => photo.id === id)) setCategory('all');
    setActiveId(id);
    setZoomed(false);
    viewportRef.current?.scrollTo(0, 0);
  }

  function movePhoto(direction: number) {
    if (photos.length < 2) return;
    const next = (activeIndex + direction + photos.length) % photos.length;
    showPhoto(photos[next].id);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Tab') {
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      movePhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  function toggleZoom() {
    if (Date.now() - lastSwipe.current < 350) return;
    setZoomed(!zoomed);
    requestAnimationFrame(() => {
      const viewport = viewportRef.current;
      if (viewport) viewport.scrollTo(
        zoomed ? 0 : (viewport.scrollWidth - viewport.clientWidth) / 2,
        zoomed ? 0 : (viewport.scrollHeight - viewport.clientHeight) / 2,
      );
    });
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStart.current = !zoomed && event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !event.changedTouches[0]) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      lastSwipe.current = Date.now();
      movePhoto(dx < 0 ? 1 : -1);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav aria-label={language === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'} className={styles.breadcrumb}>
          <Link href="/">{text.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{text.title}</span>
        </nav>

        <section className={styles.hero} aria-labelledby="production-title">
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>{text.eyebrow}</p>
            <h1 id="production-title">{text.heading}<span>{text.accent}</span></h1>
            <p className={styles.introduction}>{text.introduction}</p>
            <p className={styles.place}><MapPin size={16} aria-hidden="true" />{text.location}</p>
            <a href="#production-images" className={styles.exploreLink}>{text.explore}<ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <button type="button" className={styles.heroPhoto} onClick={() => showPhoto(hero.id)} aria-label={`${text.open}: ${hero.title[language]}`}>
            <Image src={hero.image} alt={hero.alt[language]} fill preload sizes="(max-width: 767px) 100vw, 58vw" className={styles.cover} />
            <span className={styles.photoCount}>{String(productionPhotos.length).padStart(2, '0')} {text.images}</span>
            <span className={styles.heroPhotoCaption}>
              <span><strong>{text.heroCaption}</strong><span>{text.fullScreen}</span></span>
              <span className={styles.expandCircle}><Expand size={21} aria-hidden="true" /></span>
            </span>
          </button>
        </section>

        <section id="production-images" className={styles.collection} aria-labelledby="collection-title">
          <header className={styles.collectionHeader}>
            <div><p className={styles.eyebrow}>{text.title}</p><h2 id="collection-title">{text.collection}</h2></div>
            <p>{text.collectionDescription}</p>
          </header>
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label={text.filters}>
              <button type="button" aria-pressed={category === 'all'} aria-controls="production-grid" onClick={() => setCategory('all')} data-filter="all">
                {text.all}<span>{productionPhotos.length}</span>
              </button>
              {productionCategories.map(item => (
                <button key={item.id} type="button" aria-pressed={category === item.id} aria-controls="production-grid" onClick={() => setCategory(item.id)} data-filter={item.id}>
                  {item.label[language]}<span>{productionPhotos.filter(photo => photo.category === item.id).length}</span>
                </button>
              ))}
            </div>
            <p className={styles.resultCount} role="status">{photos.length} {photos.length === 1 ? text.image : text.images}</p>
          </div>

          <div id="production-grid" className={styles.galleryGrid} data-filtered={category !== 'all'} data-single={photos.length === 1}>
            {photos.map((photo, index) => (
              <button key={photo.id} type="button" className={styles.tile} onClick={() => showPhoto(photo.id)} aria-label={`${text.open}: ${photo.title[language]}`} data-photo-id={photo.id}>
                <span className={styles.imageFrame}>
                  <Image src={photo.image} alt={photo.alt[language]} fill sizes={category === 'all' && index === 0 ? '(max-width: 767px) 100vw, 66vw' : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'} className={styles.cover} />
                  <span className={styles.tileNumber} aria-hidden="true">{String(productionPhotos.indexOf(photo) + 1).padStart(2, '0')}</span>
                  <span className={styles.tileExpand} aria-hidden="true"><Plus size={24} /></span>
                </span>
                <span className={styles.tileCaption}><span><small>{productionCategories.find(item => item.id === photo.category)?.label[language]}</small><strong>{photo.title[language]}</strong></span><ArrowUpRight size={21} aria-hidden="true" /></span>
              </button>
            ))}
          </div>
          <div className={styles.collectionFooter}><p>{text.end}</p><Link href="/products">{text.products}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        </section>
      </div>

      <dialog ref={dialogRef} className={styles.viewer} aria-labelledby="gallery-viewer-title" aria-label={text.viewer} onKeyDown={handleKeyDown} onClose={() => { setActiveId(null); setZoomed(false); }}>
        {activePhoto && (
          <>
            <header className={styles.viewerHeader}>
              <div><p>{text.title}</p><h2 id="gallery-viewer-title">{activePhoto.title[language]}</h2></div>
              <div className={styles.viewerTools}>
                <button type="button" onClick={toggleZoom} aria-label={zoomed ? text.zoomOut : text.zoomIn} aria-pressed={zoomed} data-action="zoom">{zoomed ? <ZoomOut size={21} /> : <ZoomIn size={21} />}</button>
                <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()} aria-label={text.close} data-action="close"><X size={24} /></button>
              </div>
            </header>
            <div className={styles.viewerStage}>
              <button type="button" className={styles.imageArrow} onClick={() => movePhoto(-1)} disabled={photos.length < 2} aria-label={text.previous} data-action="previous"><ArrowLeft size={23} /></button>
              <div ref={viewportRef} className={`${styles.imageViewport} ${zoomed ? styles.zoomViewport : ''}`} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null; }}>
                <button type="button" className={`${styles.imageCanvas} ${zoomed ? styles.zoomCanvas : ''}`} onClick={toggleZoom} aria-label={zoomed ? text.zoomOut : text.zoomIn} aria-pressed={zoomed}>
                  <Image src={activePhoto.image} alt={activePhoto.alt[language]} fill sizes="100vw" loading="eager" className={styles.viewerImage} />
                </button>
              </div>
              <button type="button" className={styles.imageArrow} onClick={() => movePhoto(1)} disabled={photos.length < 2} aria-label={text.next} data-action="next"><ArrowRight size={23} /></button>
            </div>
            <div className={styles.viewerCaption}>
              <p>{activePhoto.description[language]}</p>
              <span role="status" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} <span>/ {String(photos.length).padStart(2, '0')}</span></span>
            </div>
            <div className={styles.viewerBottom}>
              <div className={styles.thumbnails} role="group" aria-label={text.thumbnails}>
                {photos.map(photo => (
                  <button ref={photo.id === activeId ? activeThumbnailRef : undefined} key={photo.id} type="button" onClick={() => showPhoto(photo.id)} aria-label={photo.title[language]} aria-pressed={photo.id === activeId} data-thumbnail={photo.id}>
                    <Image src={photo.image} alt="" fill sizes="72px" className={styles.cover} />
                  </button>
                ))}
              </div>
              <p className={styles.viewerHint}>{text.instructions}</p>
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}
