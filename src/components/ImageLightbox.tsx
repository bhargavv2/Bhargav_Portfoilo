import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  title: string;
  src: string;
  lightBackdrop?: boolean;
  onClose: () => void;
}

export function ImageLightbox({
  title,
  src,
  lightBackdrop = false,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full rounded-2xl border border-white/15 bg-[#08080a] p-3 sm:p-4 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 pb-3 px-1">
          <p className="font-mono text-xs sm:text-sm text-zinc-200 truncate">
            {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title} preview`}
            className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <img
          src={src}
          alt={title}
          className={`w-full max-h-[82vh] object-contain rounded-xl ${
            lightBackdrop ? 'bg-white' : 'bg-black'
          }`}
        />
      </div>
    </div>
  );
}
