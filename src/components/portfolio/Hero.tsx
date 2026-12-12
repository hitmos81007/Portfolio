import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react";
import { student } from "@/lib/portfolio-data";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.78]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [1, 1, 0.65]);
  const gridOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 0.15]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="portrait-hero" aria-labelledby="hero-title">
      <div className="portrait-stage">
        <motion.div aria-hidden="true" className="portrait-grid" style={reduceMotion ? undefined : { opacity: gridOpacity }} />
        <div aria-hidden="true" className="portrait-stage-halo" />
        <div className="portrait-stage-inner">
          <div className="portrait-intro">
            <p className="portrait-kicker"><span className="portrait-dot" /> Open to internships</p>
            <h1 id="hero-title" className="text-gradient-gold">{student.name}</h1>
            <p className="portrait-role">AI / ML &amp; Software Development</p>
            <div className="portrait-rule" aria-hidden="true" />
            <p className="portrait-location">{student.location}</p>
          </div>

          <motion.div
            className="portrait-motion"
            style={reduceMotion ? undefined : { scale: portraitScale, y: portraitY, opacity: portraitOpacity }}
          >
            <div className="portrait-frame">
              <div className="portrait-orbit" aria-hidden="true" />
              <div className="portrait-viewport">
                <img
                  className="portrait-image"
                  src="/images/mohit-hero.webp"
                  alt="Portrait of Mohit S"
                  width={420}
                  height={530}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="portrait-scanlines" aria-hidden="true" />
                <div className="portrait-sweep" aria-hidden="true" />
              </div>
              <span className="portrait-marker portrait-marker-left" aria-hidden="true">01 / PROFILE</span>
              <span className="portrait-marker portrait-marker-right" aria-hidden="true">AI · ML</span>
            </div>
          </motion.div>

          <div className="portrait-summary">
            <p className="portrait-kicker">Building with purpose</p>
            <h2>Turning ideas into <em>real solutions.</em></h2>
            <p className="portrait-description">{student.tagline}</p>
            <div className="portrait-actions">
              <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-medium text-[color:var(--ink)] shadow-gold-glow transition hover:scale-[1.03]">
                View projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href={student.resume} download className="inline-flex items-center gap-2 text-sm text-foreground transition hover:text-gold">
                <Download className="h-4 w-4" /> Download résumé
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm text-foreground transition hover:text-gold">
                <Mail className="h-4 w-4" /> Contact me
              </a>
            </div>
          </div>
        </div>

        <div className="portrait-stage-bottom">
          <span className="portrait-index" aria-hidden="true">01 — Introduction</span>
          <a href="#about" className="portrait-scroll-link">
            <ArrowDown className="h-4 w-4" /> Explore my portfolio
          </a>
          <div className="portrait-progress" aria-hidden="true">
            <motion.span style={reduceMotion ? { scaleX: 1 } : { scaleX: progress }} />
          </div>
        </div>
      </div>
    </section>
  );
}
