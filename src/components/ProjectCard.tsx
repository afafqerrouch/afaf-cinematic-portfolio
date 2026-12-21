// ProjectCard: één projectkaart. De gegevens komen binnen via de prop "project".
import type { Project } from '../types/project';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-6 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">

      {/* Top Gold Border Light Flare */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

      {/* Corner Minimal L-Brackets */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

      {/* Groot volgnummer als versiering op de achtergrond (via CSS, dus niet voorgelezen) */}
      <span
        aria-hidden="true"
        data-nummer={project.number}
        className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none before:content-[attr(data-nummer)]"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      />

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">

        {/* Left Column (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-xs font-mono font-bold text-[#D4AF37]">
                {project.number} {'//'}
              </span>
              <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                {project.category}
              </span>
            </div>

            <h3
              className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {project.title}
            </h3>

            <p
              className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {project.description}
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
          <div className="space-y-3">
            <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#A98C6E] block mb-2">
              {'// KENMERKEN'}
            </span>
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
              >
                <span className="text-[10px] font-mono text-[#A8988B]">
                  {m.label}
                </span>
                <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* De knop staat er alleen als het project een link heeft */}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>{project.linkLabel}</span>
              <span className="text-xs">↗</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
}

export default ProjectCard;
