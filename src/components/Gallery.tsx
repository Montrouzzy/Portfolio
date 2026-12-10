import { useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { assetUrl } from '../lib/assets';
import type { Media } from '../types';

export default function Gallery({ images, label }: { images: Media[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Media | null>(null);
  if (!images.length) return null;
  function show(image: Media) { setSelected(image); dialog.current?.showModal(); }
  return <>
    <div className="gallery" aria-label={label}>{images.map(image => <button key={image.src} className="gallery-item" onClick={() => show(image)} aria-label={`Увеличить: ${image.alt}`}>
      <img src={assetUrl(image.src)} alt={image.alt} loading="lazy" />
      <span><Expand size={16} />{image.alt}</span>
    </button>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label={selected?.alt || label} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button autoFocus className="icon-button lightbox-close" onClick={() => dialog.current?.close()} aria-label="Закрыть изображение"><X /></button>
      {selected && <figure><img src={assetUrl(selected.src)} alt={selected.alt} /><figcaption>{selected.alt}</figcaption></figure>}
    </dialog>
  </>;
}
