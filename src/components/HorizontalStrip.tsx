import { projectData, Photograph } from '../data/storyContent';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface HorizontalStripProps {
  onImageClick: (photo: Photograph) => void;
}

export function HorizontalStrip({ onImageClick }: HorizontalStripProps) {
  const stripPhotos = projectData.photographs;

  return (
    <section className="py-20 bg-white border-b border-stone-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-stone-600 text-xs uppercase tracking-[0.2em]">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Travelling Landscape Sequence</span>
        </div>
        <span className="text-xs text-stone-400 uppercase tracking-widest hidden sm:inline">Drag or scroll horizontally</span>
      </div>

      {/* Infinite scrolling / moving visual track */}
      <div className="relative w-full overflow-x-auto pb-6 scrollbar-none flex gap-6 px-6 md:px-8">
        {stripPhotos.concat(stripPhotos).map((photo, index) => (
          <motion.div
            key={`${photo.id}-${index}`}
            whileHover={{ scale: 1.03, y: -4 }}
            transition={{ duration: 0.3 }}
            onClick={() => onImageClick(photo)}
            className="flex-shrink-0 w-72 md:w-88 bg-[#FAFAF9] border border-stone-200 rounded-xl overflow-hidden shadow-xs cursor-pointer group"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-4">
              <p className="text-xs text-stone-800 font-light line-clamp-1 group-hover:text-stone-900">
                {photo.caption}
              </p>
              <span className="block text-[10px] text-stone-400 uppercase tracking-widest mt-1">
                Frame #{index + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
