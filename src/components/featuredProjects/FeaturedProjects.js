import React from "react";
import "./FeaturedProjects.css";
import { featuredProjects } from "../../portfolio";
import { Fade } from "react-reveal";

// Mouse-following glow: writes the pointer position into CSS variables.
function trackPointer(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - rect.left}px`
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${event.clientY - rect.top}px`
  );
}

export default function FeaturedProjects() {
  return (
    <section className="featured-projects">
      <p className="featured-prompt">
        <span className="prompt-symbol">$</span> ls ./featured --sort=impact
        <span className="prompt-cursor" aria-hidden="true" />
      </p>
      <h2 className="featured-title">Featured projects</h2>
      <div className="featured-grid">
        {featuredProjects.map((project, index) => (
          <Fade
            bottom
            duration={1000}
            delay={index * 120}
            distance="24px"
            key={project.name}
          >
            <article className="featured-card" onMouseMove={trackPointer}>
              <div className="featured-window-bar">
                <span className="dot dot-red" />
                <span className="dot dot-amber" />
                <span className="dot dot-green" />
                <span className="featured-filename">{project.name}.ts</span>
              </div>
              <div className="featured-preview" aria-hidden="true">
                <div className="preview-bar">
                  <span className="preview-url">{project.name}.app</span>
                </div>
                <div className="preview-screen">
                  <span className="preview-block preview-hero" />
                  <span className="preview-line" />
                  <span className="preview-line short" />
                  <div className="preview-grid">
                    <span className="preview-tile" />
                    <span className="preview-tile" />
                    <span className="preview-tile" />
                  </div>
                </div>
                <span className="preview-tag">Concept preview</span>
              </div>
              <div className="featured-body">
                <p className="featured-summary">
                  <span className="comment">{"// "}</span>
                  {project.summary}
                </p>
                <ul className="featured-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <span className="arrow">→</span> {item}
                    </li>
                  ))}
                </ul>
                <div className="featured-stack">
                  {project.stack.map((tech) => (
                    <span className="featured-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  className="featured-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  git open {project.name} →
                </a>
              </div>
            </article>
          </Fade>
        ))}
      </div>
    </section>
  );
}
