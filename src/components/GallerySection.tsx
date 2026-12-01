import { projectData, Photograph } from '../data/storyContent';
import { motion } from 'motion/react';
import { Maximize2, Sparkles } from 'lucide-react';

interface GallerySectionProps {
  onImageClick: (photo: Photograph) => void;
}

export function GallerySection({ onImageClick }: GallerySectionProps) {
  const photographs = projectData.photographs;

  return (
    <section id="gallery" className="py-28 bg-[#FAF6EE] border-b border-[#E6E0D4]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Exhibition Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#5B664B] bg-white px-4 py-1.5 rounded-full border border-[#E6E0D4] shadow-2xs mb-3 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Curated Exhibition Gallery</span>
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#1A1816] tracking-tight mb-4 font-normal">
              The Collection
            </h2>
            <p className="text-base text-[#6B655E] font-light leading-relaxed">
              Every photograph captures a fleeting moment of ordinary grace. Click any piece to open the immersive viewer.
            </p>
          </motion.div>
        </div>

        {/* Consistent, Well-Aligned Professional Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {photographs.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              onClick={() => onImageClick(photo)}
              className="group cursor-pointer bg-white border border-[#E6E0D4] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden bg-[#F0EBE1] aspect-4/3">
                <img
                  src={photo.url}
                  alt={photo.alt}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${photo.id}/1200/800`;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-[#1A1816]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white bg-[#1A1816]/90 backdrop-blur-xs px-3.5 py-1.5 rounded-lg shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5 text-[#BE185D]" />
                    <span>View Frame 0{index + 1}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col grow justify-between bg-white">
                <p className="font-serif text-sm md:text-base text-[#1A1816] font-normal leading-relaxed mb-4 group-hover:text-[#BE185D] transition-colors">
                  {photo.caption}
                </p>
                <div className="flex items-center justify-between text-[11px] text-[#6B655E] uppercase tracking-widest pt-3 border-t border-[#F0EBE1]">
                  <span>Frame 0{index + 1}</span>
                  <span>{photo.credit}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
