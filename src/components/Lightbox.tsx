import { useEffect } from 'react';
import { Photograph, projectData } from '../data/storyContent';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

interface LightboxProps {
  currentPhoto: Photograph | null;
  onClose: () => void;
  onNavigate: (photo: Photograph) => void;
}

export function Lightbox({ currentPhoto, onClose, onNavigate }: LightboxProps) {
  const photographs = projectData.photographs;
  const currentIndex = currentPhoto ? photographs.findIndex((p) => p.id === currentPhoto.id) : -1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!currentPhoto) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const prevIndex = (currentIndex - 1 + photographs.length) % photographs.length;
        onNavigate(photographs[prevIndex]);
      } else if (e.key === 'ArrowRight') {
        const nextIndex = (currentIndex + 1) % photographs.length;
        onNavigate(photographs[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPhoto, currentIndex, photographs, onClose, onNavigate]);

  if (!currentPhoto) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + photographs.length) % photographs.length;
    onNavigate(photographs[prevIndex]);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % photographs.length;
    onNavigate(photographs[nextIndex]);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
    >
      {/* Top bar controls */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10 text-white">
        <div className="text-xs uppercase tracking-[0.15em] bg-stone-900/90 px-3.5 py-1.5 rounded border border-stone-800">
          Frame {currentIndex + 1} of {photographs.length}
        </div>

        <button
          onClick={onClose}
          className="p-2.5 bg-stone-900 hover:bg-stone-800 border border-stone-800 rounded-full text-white transition-colors cursor-pointer shadow-md"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 bg-stone-900/90 hover:bg-stone-800 border border-stone-800 rounded-full text-white transition-colors cursor-pointer z-20 shadow-lg"
        aria-label="Previous Photograph"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 bg-stone-900/90 hover:bg-stone-800 border border-stone-800 rounded-full text-white transition-colors cursor-pointer z-20 shadow-lg"
        aria-label="Next Photograph"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Center Image & Caption Container */}
      <div
        className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[68vh] overflow-hidden rounded bg-stone-900 shadow-2xl border border-stone-800">
          <img
            src={currentPhoto.url}
            alt={currentPhoto.alt}
            className="max-h-[68vh] max-w-full object-contain block mx-auto"
          />
        </div>

        <div className="mt-5 text-center max-w-xl px-4 text-white">
          <p className="text-sm md:text-base font-light leading-relaxed mb-1.5">
            {currentPhoto.caption}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-stone-400 uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-stone-300" />
            <span>{currentPhoto.credit}</span>
            <span>•</span>
            <span>Press Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
