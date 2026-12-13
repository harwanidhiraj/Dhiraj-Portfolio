import { useMemo, useState } from "react";
import { Github, ExternalLink, type LucideIcon } from "lucide-react";
import SectionBlock from "./SectionBlock";
import TechTag from "./common/TechTag";
import { PROJECTS, type Project, type ProjectCategory } from "@/constants";

interface ProjectLinkItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const getProjectLinks = (project: Project): ProjectLinkItem[] => {
  const links: ProjectLinkItem[] = [];
  if (project.githubUrl?.trim()) {
    links.push({ href: project.githubUrl.trim(), label: "Source Code", icon: Github });
  }
  if (project.liveUrl?.trim()) {
    links.push({ href: project.liveUrl.trim(), label: "Live Preview", icon: ExternalLink });
  }
  return links;
};

type FilterValue = "All" | ProjectCategory;

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const categories = useMemo(() => {
    const present = Array.from(
      new Set(
        PROJECTS.map((p) => p.category).filter(
          (cat): cat is ProjectCategory => Boolean(cat),
        ),
      ),
    );
    return present.length > 1 ? (["All", ...present] as FilterValue[]) : [];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <SectionBlock id="projects" title="Projects">
      {categories.length > 0 && (
        <div
          className="flex flex-wrap gap-2.5 mb-8"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`px-3.5 py-1.5 border-2 border-black dark:border-white/80 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-black text-white dark:bg-white dark:text-black shadow-none translate-x-[2px] translate-y-[2px]"
                    : "bg-white dark:bg-zinc-900 text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.4)] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8">
        {filteredProjects.map((project, idx) => {
          const projectLinks = getProjectLinks(project);
          return (
            <div
              key={project.title}
              className="group relative border-2 border-black dark:border-white/80 p-6 flex flex-col justify-between hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.25)] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-zinc-900"
            >
              <span className="absolute top-4 right-5 font-mono text-xs font-bold text-foreground/30 tracking-wider group-hover:text-foreground/70 transition-colors duration-300">
                {String(idx + 1).padStart(2, "0")}
              </span>

              {project.isNew && (
                <div className="absolute -top-3 left-6 bg-black dark:bg-white text-white dark:text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest border-2 border-black dark:border-white z-10">
                  FEATURED PROJECT
                </div>
              )}

              <div>
                <div className="pr-12">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl md:text-2xl font-black text-foreground group-hover:underline decoration-4 underline-offset-4">
                      {project.title}
                    </h3>
                    {project.category && (
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-black/20 dark:border-white/25 bg-black/5 dark:bg-white/10 text-foreground/70">
                        {project.category}
                      </span>
                    )}
                  </div>
                  {project.subtitle && (
                    <p className="font-mono text-xs md:text-sm text-foreground/60 font-semibold mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                {project.bullets && project.bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {project.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="body-text text-sm md:text-base flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-black dark:bg-white shrink-0 mt-2.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  project.description && (
                    <p className="body-text mt-4 text-sm md:text-base font-normal">
                      {project.description}
                    </p>
                  )
                )}

                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                  {project.tags.map((tag) => (
                    <TechTag key={tag} label={tag} />
                  ))}
                </div>
              </div>

              {projectLinks.length > 0 && (
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                  {projectLinks.map(({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-black dark:border-white/80 bg-white dark:bg-zinc-950 text-foreground text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.4)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionBlock>
  );
};

export default ProjectsSection;

