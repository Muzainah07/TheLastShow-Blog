import { projectData } from '../data/storyContent';

export function AboutFooter() {
  return (
    <footer id="about" className="py-24 bg-[#FAF6EE] border-t border-[#E6E0D4]">
      <div className="max-w-2xl mx-auto px-6 md:px-8 text-center space-y-10">
        
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1A1816] tracking-tight">
            ABOUT ME
          </h2>
        </div>

        <div className="bg-white border border-[#E6E0D4] rounded-xl p-8 md:p-10 shadow-xs space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#F0EBE1]">
            <span className="text-xs uppercase tracking-[0.2em] text-[#6B655E] font-medium">Name</span>
            <span className="text-base text-[#1A1816] font-medium mt-1 sm:mt-0">{projectData.author}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#F0EBE1]">
            <span className="text-xs uppercase tracking-[0.2em] text-[#6B655E] font-medium">Profession</span>
            <span className="text-base text-[#1A1816] font-medium mt-1 sm:mt-0">{projectData.profession}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <span className="text-xs uppercase tracking-[0.2em] text-[#6B655E] font-medium">Email</span>
            <a
              href={`mailto:${projectData.email}`}
              className="text-base text-[#1A1816] hover:text-[#C84B21] transition-colors hover:underline mt-1 sm:mt-0 font-medium"
            >
              {projectData.email}
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E6E0D4] text-xs text-[#6B655E] uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {projectData.title} • All Rights Reserved</p>
        </div>

      </div>
    </footer>
  );
}
