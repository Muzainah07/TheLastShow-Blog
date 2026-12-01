import { projectData } from '../data/storyContent';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';

interface HeaderSectionProps {
  onExplore: () => void;
}

export function HeaderSection({ onExplore }: HeaderSectionProps) {
  return (
    <section id="header" className="relative min-h-[90vh] flex flex-col items-center justify-center bg-[#FAFAF9] overflow-hidden pt-28 pb-20 border-b border-stone-200">
      
      {/* Background Floating Decorative Elements / Subtle Parallax Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-stone-200/50 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-amber-100/30 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        
        {/* Exhibition Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-300 text-stone-700 text-xs uppercase tracking-[0.25em] mb-8 shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Interactive Photography Exhibition</span>
        </motion.div>

        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-stone-900 tracking-tight mb-6 font-normal leading-[1.05]"
        >
          {projectData.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          className="font-serif text-xl md:text-2xl text-stone-600 italic max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {projectData.subtitle}
        </motion.p>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="text-base md:text-lg text-stone-600 font-light max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {projectData.introduction}
        </motion.p>

        {/* Layered Preview Hero Images (Collage / Exhibition preview) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12"
        >
          {projectData.photographs.slice(0, 3).map((photo, i) => (
            <div
              key={photo.id}
              className={`relative rounded-xl overflow-hidden shadow-md bg-white p-2 border border-stone-200 transform transition-transform duration-500 hover:-translate-y-1 ${
                i === 1 ? 'md:-translate-y-4' : i === 2 ? 'md:translate-y-4' : ''
              }`}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-stone-100">
                <img src={photo.url} alt={photo.alt} className="w-full h-full object-cover" />
              </div>
              <p className="text-[11px] text-stone-500 mt-2 line-clamp-1 italic px-1">{photo.caption}</p>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={onExplore}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="group inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 transition-colors cursor-pointer mt-6"
        >
          <span>Explore Exhibition</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-stone-600" />
        </motion.button>

      </div>
    </section>
  );
}
