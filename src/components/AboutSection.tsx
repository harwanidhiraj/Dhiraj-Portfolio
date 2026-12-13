import SectionBlock from "./SectionBlock";
import AnimatedAvatar from "./AnimatedAvatar";
import TechTag from "./common/TechTag";
import { PERSONAL_INFO, ENGINEERING_PILLARS } from "@/constants";

const AboutSection = () => (
  <SectionBlock id="about" title="Professional Summary">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
      <AnimatedAvatar />
      <div className="flex-1">
        <p className="body-text max-w-2xl text-base md:text-lg leading-relaxed first-letter:text-4xl first-letter:font-black first-letter:mr-1.5 first-letter:float-left first-letter:leading-none">
          {PERSONAL_INFO.summary}
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t-2 border-black/10 dark:border-white/15 pt-6 max-w-2xl">
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Location & Timezone
            </span>
            <span className="font-bold text-foreground">
              {PERSONAL_INFO.location} · {PERSONAL_INFO.timezone}
            </span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Availability
            </span>
            <span className="font-bold text-foreground">
              {PERSONAL_INFO.availability}
            </span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Email
            </span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="font-bold text-foreground hover:underline break-all"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Phone / WhatsApp
            </span>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="font-bold text-foreground hover:underline"
            >
              {PERSONAL_INFO.phone}
            </a>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Specialization
            </span>
            <span className="font-bold text-foreground">
              Full Stack & Shopify Development
            </span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-foreground/50 font-mono block">
              Experience
            </span>
            <span className="font-bold text-foreground">4+ Years</span>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-14 pt-10 border-t-2 border-black/10 dark:border-white/15">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 block mb-1">
            How I Build
          </span>
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-foreground">
            Engineering Approach & Core Pillars
          </h3>
        </div>
        <span className="font-mono text-xs text-foreground/50">
          {String(ENGINEERING_PILLARS.length).padStart(2, "0")} Pillars
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ENGINEERING_PILLARS.map((pillar, idx) => (
          <div
            key={pillar.title}
            className="group relative border-2 border-black dark:border-white/80 bg-white dark:bg-zinc-900 p-5 sm:p-6 transition-all duration-300 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.25)] hover:-translate-x-0.5 hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  {pillar.title}
                </h4>
                <span className="font-mono text-xs font-bold text-foreground/30 group-hover:text-foreground/70 transition-colors">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="body-text text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-black/10 dark:border-white/10">
              {pillar.tags.map((tag) => (
                <TechTag key={tag} label={tag} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </SectionBlock>
);

export default AboutSection;

