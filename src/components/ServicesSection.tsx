import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import SectionBlock from "./SectionBlock";
import TechTag from "./common/TechTag";
import FiverrIcon from "./common/FiverrIcon";
import { FREELANCE_SERVICES, PERSONAL_INFO } from "@/constants";

const ServicesSection = () => (
  <SectionBlock id="services" title="Freelance Services">
    <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 border-black dark:border-white/80 bg-white/70 dark:bg-zinc-900/70 p-4 sm:p-5">
      <div>
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-foreground/60 mb-1">
          Open for Client Work · {PERSONAL_INFO.timezone}
        </p>
        <p className="font-bold text-sm sm:text-base text-foreground">
          Fixed-Scope Projects · Part-Time / Monthly Retainers · Bug Fixes & Speed Audits
        </p>
      </div>
      <a
        href={PERSONAL_INFO.fiverrUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-black dark:border-white bg-black dark:bg-white text-white dark:text-black font-mono text-xs uppercase tracking-wider font-bold shrink-0 hover:bg-white hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white transition-colors"
      >
        <FiverrIcon className="w-4 h-4" />
        <span>Hire on Fiverr</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
      {FREELANCE_SERVICES.map((service, idx) => (
        <div
          key={service.title}
          className="group relative border-2 border-black dark:border-white/80 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.25)] hover:-translate-x-1 hover:-translate-y-1"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                {service.title}
              </h3>
              <span className="font-mono text-xs font-bold text-foreground/30 group-hover:text-foreground/70 transition-colors shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="body-text text-sm leading-relaxed mb-4">
              {service.description}
            </p>

            <ul className="space-y-2 mb-5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="text-xs sm:text-sm text-foreground/85 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-foreground/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {service.tags.map((tag) => (
                <TechTag key={tag} label={tag} />
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-bold text-foreground hover:underline underline-offset-4 self-start"
            >
              <span>Discuss this service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  </SectionBlock>
);

export default ServicesSection;
