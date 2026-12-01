import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { TrainJourney3D } from './components/TrainJourney3D';
import { GallerySection } from './components/GallerySection';
import { StorySection } from './components/StorySection';
import { AboutFooter } from './components/AboutFooter';
import { Lightbox } from './components/Lightbox';
import { Photograph } from './data/storyContent';

export default function App() {
  const [activeSection, setActiveSection] = useState('gallery');
  const [lightboxPhoto, setLightboxPhoto] = useState<Photograph | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['header', 'gallery', 'story', 'about'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId === 'header' ? 'gallery' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#1C1917] selection:bg-stone-300">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main>
        <TrainJourney3D onExplore={() => handleNavigate('gallery')} />
        <GallerySection onImageClick={(photo) => setLightboxPhoto(photo)} />
        <StorySection />
        <AboutFooter />
      </main>

      <Lightbox
        currentPhoto={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        onNavigate={(photo) => setLightboxPhoto(photo)}
      />
    </div>
  );
}
