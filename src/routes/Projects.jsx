import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import ProjectVisual from "../components/ProjectVisual.jsx";
import { projects } from "../data/projects.js";
import { useBreakpoint } from "../hooks/useBreakpoint.js";
import GridPaper from "../components/GridPaper.jsx";
import { useA11yReducedMotion } from "../hooks/useA11yReducedMotion.js";

export default function Projects({ theme, mode, setRoute }) {
  const { isMobile, isTablet } = useBreakpoint();
  const reduced = useA11yReducedMotion();

  return (
    <div style={{ paddingTop: isMobile ? 100 : 130, paddingBottom: 100, position: "relative" }}>
      <GridPaper theme={theme} />
      <section style={{ padding: isMobile ? "0 4vw 40px" : "0 6vw 60px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative" }}>
          <Reveal>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: isMobile ? 22 : 28, color: theme.accent, marginBottom: 8 }}>
              selected work ✦
            </div>
            <h1 style={{
              fontFamily: "Inter", fontSize: "clamp(42px, 6vw, 84px)",
              fontWeight: 500, letterSpacing: "-0.04em", color: theme.ink,
              margin: 0, lineHeight: 1.05,
            }}>
              Everything I've crafted so far.
            </h1>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: isMobile ? "0 4vw" : "0 6vw", position: "relative", zIndex: 1 }}>
        <div style={{
          maxWidth: isMobile ? 600 : 1400, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(auto-fit, minmax(min(150px, 100%), 1fr))" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          gap: isMobile ? 14 : 32,
        }}>
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProjectCard p={p} theme={theme} mode={mode} setRoute={setRoute} isMobile={isMobile} isTablet={isTablet} reduced={reduced} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ p, theme, mode, setRoute, isMobile, isTablet, reduced }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (p.pdfLink) window.open(p.pdfLink, "_blank");
          else {
            setRoute(`project:${p.id}`);
          }
        }
      }}
      onClick={() => {
        if (p.pdfLink) {
          window.open(p.pdfLink, "_blank");
        } else {
          setRoute(`project:${p.id}`);
        }
      }}
      onHoverStart={() => { if (!reduced) { setIsHovered(true); } }}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={reduced ? undefined : { y: -10 }}
      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
      style={{
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        borderRadius: isMobile ? 18 : 22,
        overflow: "hidden",
        background: theme.card,
        border: `1px solid ${isHovered ? theme.accent + "40" : theme.line}`,
        transition: "border-color 0.4s ease, box-shadow 0.4s ease",
        boxShadow: isHovered
          ? (mode === "dark"
            ? `0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px ${theme.accent}25`
            : `0 20px 50px rgba(0,0,0,0.1), 0 0 0 1px ${theme.accent}20`)
          : (mode === "dark"
            ? "0 4px 20px rgba(0,0,0,0.3)"
            : "0 4px 20px rgba(0,0,0,0.03)"),
      }}
      data-magnet="0"
      data-cursor="view"
      data-cursor-label="View"
    >
      {/* Image */}
      <div style={{
        width: "100%",
        aspectRatio: "1/1",
        background: `linear-gradient(135deg, ${theme[p.color1]}, ${theme[p.color2]})`,
        position: "relative",
        overflow: "hidden",
      }}>
        <ProjectVisual project={p} theme={theme} hover={isHovered} />
      </div>

      {/* Info */}
      <div style={{
        padding: isMobile ? "12px 12px 14px" : "22px 24px 22px",
        display: "flex", flexDirection: "column", flex: 1,
      }}>
        {/* Domain */}
        {!isMobile && (
          <div style={{
            fontFamily: "'Caveat', cursive", fontSize: 19, lineHeight: 1.1,
            color: theme.accent, marginBottom: 6,
          }}>{p.domain}</div>
        )}

        <h3 style={{
          fontFamily: "Inter", fontSize: isMobile ? 15 : isTablet ? 21 : 23,
          fontWeight: 600, letterSpacing: "-0.025em",
          color: isHovered ? theme.accent : theme.ink,
          margin: 0, lineHeight: 1.15,
          transition: "color 0.3s ease",
        }}>{p.title}</h3>

        <div style={{
          fontFamily: "Inter", fontSize: isMobile ? 12 : 14, fontWeight: 500,
          color: theme.inkSoft, marginTop: isMobile ? 3 : 6, lineHeight: 1.3,
        }}>{p.subtitle}</div>

        {!isMobile && (
          <>
            <p style={{
              fontFamily: "Inter", fontSize: 14, lineHeight: 1.55, color: theme.inkMute,
              margin: "14px 0 0",
              display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
              overflow: "hidden", minHeight: "3.1em",
            }}>{p.description}</p>

            <div style={{
              marginTop: "auto", paddingTop: 18,
            }}>
              <div style={{
                borderTop: `1px solid ${theme.line}`, paddingTop: 16,
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{
                  fontFamily: "Inter", fontSize: 13, fontWeight: 600,
                  color: isHovered ? theme.accent : theme.ink,
                  transition: "color 0.3s ease",
                }}>View case study</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ x: isHovered && !reduced ? 3 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  style={{
                    width: 36, height: 36, borderRadius: 999,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: isHovered ? theme.accent : "transparent",
                    border: `1px solid ${isHovered ? theme.accent : theme.line}`,
                    transition: "background 0.3s ease, border-color 0.3s ease",
                  }}
                >
                  <ArrowRight size={16} color={isHovered ? "#fff" : theme.ink} />
                </motion.span>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
