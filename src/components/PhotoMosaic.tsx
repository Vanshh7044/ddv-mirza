import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { srcSet } from '../utils/img';

export type MosaicPhoto = { src: string; label: string };

/**
 * One large photo and up to four smaller ones beside it (two rows). On phones the large
 * photo sits on top with the rest in a swipeable row. Any photo opens a full-screen viewer.
 */
export default function PhotoMosaic({ photos, title }: { photos: MosaicPhoto[]; title: string }) {
  const list = photos.filter((p, i, a) => p.src && a.findIndex((q) => q.src === p.src) === i).slice(0, 5);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open, list.length]);

  if (!list.length) return null;
  const [main, ...rest] = list;

  const Img = ({ p, i, eager = false, className = '' }: { p: MosaicPhoto; i: number; eager?: boolean; className?: string }) => (
    <button
      type="button"
      onClick={() => setOpen(i)}
      aria-label={`Open photo: ${p.label}`}
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-sand ${className}`}
    >
      <img
        src={p.src}
        srcSet={srcSet(p.src)}
        sizes={i === 0 ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 22vw, 45vw'}
        alt={i === 0 ? title : `${p.label}, ${title}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      {i > 0 && (
        <span className="absolute bottom-2 left-2 bg-black/55 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-md">{p.label}</span>
      )}
    </button>
  );

  return (
    <>
      {/* Desktop and tablet: big photo left, 2×2 on the right */}
      <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2.5 h-[360px] lg:h-[460px]">
        <Img p={main} i={0} eager className={rest.length ? 'col-span-2 row-span-2' : 'col-span-4 row-span-2'} />
        {rest.map((p, k) => (
          <Img key={p.src} p={p} i={k + 1} className={rest.length < 3 && k === rest.length - 1 ? 'col-span-2 row-span-2' : rest.length === 3 && k === 2 ? 'col-span-2' : ''} />
        ))}
      </div>

      {/* Phones: big photo, then a swipeable row */}
      <div className="sm:hidden">
        <div className="relative aspect-[4/3]">
          <Img p={main} i={0} eager className="absolute inset-0 w-full h-full" />
          <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[11px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 pointer-events-none">
            <Images size={12} /> {list.length}
          </span>
        </div>
        {rest.length > 0 && (
          <div className="mt-2 flex gap-2 overflow-x-auto snap-x scrollbar-none -mx-3.5 px-3.5">
            {rest.map((p, k) => (
              <div key={p.src} className="relative w-[38%] shrink-0 aspect-square snap-start">
                <Img p={p} i={k + 1} className="absolute inset-0 w-full h-full !rounded-xl" />
              </div>
            ))}
          </div>
        )}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${title} photos`} className="fixed inset-0 z-[100] bg-black/95 flex flex-col" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between px-4 py-3 text-white text-sm font-bold">
            <span className="tabular-nums">{open + 1} / {list.length} · {list[open].label}</span>
            <button type="button" aria-label="Close photos" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center"><X size={20} /></button>
          </div>
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 pb-6" onClick={(e) => e.stopPropagation()}>
            <img src={list[open].src} alt={list[open].label} className="max-h-full max-w-full rounded-xl object-contain" />
            {list.length > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={() => setOpen((open - 1 + list.length) % list.length)} className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0F172A] flex items-center justify-center"><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Next photo" onClick={() => setOpen((open + 1) % list.length)} className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0F172A] flex items-center justify-center"><ChevronRight size={20} /></button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
