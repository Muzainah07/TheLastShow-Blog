import { useState } from 'react';
import { projectData } from '../data/storyContent';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

export function StorySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const paragraphs = projectData.storyParagraphs;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + paragraphs.length) % paragraphs.length);
  };

  return (
    <section id="story" className="py-28 bg-white border-b border-[#E6E0D4] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5B664B] mb-3 bg-[#FAF6EE] px-4 py-1.5 rounded-full border border-[#E6E0D4] font-medium">
            <BookOpen className="w-3.5 h-3.5 text-[#BE185D]" />
            <span>Horizontal Narrative Essay</span>
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1A1816] tracking-tight mb-4">
            {projectData.storyTitle}
          </h2>
          <p className="text-base text-[#6B655E] font-light max-w-lg mx-auto">
            Explore the continuous story panel by panel through horizontal movement.
          </p>
        </motion.div>

        {/* Horizontal Interactive Story Card Container */}
        <div className="relative bg-[#FAF6EE] border border-[#E6E0D4] rounded-3xl p-8 sm:p-12 md:p-16 shadow-sm">
          
          <div className="min-h-55 sm:min-h-50 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="w-full space-y-6"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#5B664B] font-semibold">
                  <span>Chapter 0{currentIndex + 1} of 0{paragraphs.length}</span>
                  <div className="w-12 h-[1.5px] bg-[#BE185D]" />
                </div>

                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#1A1816] font-normal leading-[1.6]">
                  {paragraphs[currentIndex]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-10 mt-8 border-t border-[#E6E0D4]">
            <div className="flex items-center gap-2">
              {paragraphs.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#BE185D]' : 'w-2 bg-[#D4CEBF]'
                  }`}
                  aria-label={`Go to paragraph ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-3 bg-white hover:bg-[#F0EBE1] border border-[#E6E0D4] rounded-full text-[#1A1816] transition-colors cursor-pointer shadow-2xs"
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 bg-white hover:bg-[#F0EBE1] border border-[#E6E0D4] rounded-full text-[#1A1816] transition-colors cursor-pointer shadow-2xs"
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
