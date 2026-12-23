import React from "react";
import "./Greeting.css";
import "./HeroDark.css";
import Button from "../../components/button/Button";
import { greeting, socialMediaLinks } from "../../portfolio";
import { Fade } from "react-reveal";

// Lines shown in the hero terminal. Every value comes from the content file.
const terminalLines = [
  { prompt: "$", text: "whoami" },
  { output: greeting.title },
  { prompt: "$", text: "cat role.txt" },
  { output: greeting.role },
  { prompt: "$", text: "stack --core" },
  { output: greeting.highlights[3].value },
  { prompt: "$", text: "status" },
  { output: greeting.highlights[0].value },
];

const profileLinks = socialMediaLinks.filter((item) =>
  ["Github", "LinkedIn"].includes(item.name)
);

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

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <Fade bottom duration={1500} distance="30px">
      <div className="greet-main" id="greeting">
        <section className="hero-dark" onMouseMove={trackPointer}>
          <div className="hero-copy">
            <h1 className="hero-name">{greeting.title}</h1>
            <p className="hero-role">{greeting.role}</p>
            <p className="hero-intro">{greeting.subTitle}</p>

            <div className="hero-actions">
              <Button
                text="View My Work"
                href="/projects"
                theme={theme}
                className="hero-btn hero-btn-primary"
              />
              <Button
                text="Contact Me"
                href="/contact"
                theme={theme}
                className="hero-btn hero-btn-ghost"
              />
              <Button
                text="Resume"
                newTab={true}
                href={greeting.resumeLink}
                theme={theme}
                className="hero-btn hero-btn-ghost"
              />
            </div>

            <div className="hero-profiles">
              {profileLinks.map((item) => (
                <a
                  key={item.name}
                  className="hero-profile"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-terminal" aria-label="Developer terminal">
            <div className="hero-terminal-bar">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <span className="hero-terminal-title">~/rai — zsh</span>
            </div>
            <div className="hero-terminal-body">
              {terminalLines.map((line, index) => (
                <p
                  key={index}
                  className={line.prompt ? "term-command" : "term-output"}
                  style={{ animationDelay: `${index * 0.45}s` }}
                >
                  {line.prompt ? (
                    <>
                      <span className="term-prompt">{line.prompt}</span>{" "}
                      {line.text}
                    </>
                  ) : (
                    line.output
                  )}
                </p>
              ))}
              <p
                className="term-command term-last"
                style={{ animationDelay: `${terminalLines.length * 0.45}s` }}
              >
                <span className="term-prompt">$</span>
                <span className="prompt-cursor" aria-hidden="true" />
              </p>
            </div>
          </div>

          <div className="hero-cube-scene" aria-hidden="true">
            <div className="hero-cube">
              <span className="hero-cube-face face-front">{"</>"}</span>
              <span className="hero-cube-face face-back">{"{ }"}</span>
              <span className="hero-cube-face face-right">npm</span>
              <span className="hero-cube-face face-left">API</span>
              <span className="hero-cube-face face-top">SQL</span>
              <span className="hero-cube-face face-bottom">React</span>
            </div>
          </div>
        </section>

        {greeting.highlights && (
          <div className="greeting-highlights">
            {greeting.highlights.map((item) => (
              <div
                className="highlight-card"
                key={item.label}
                style={{ backgroundColor: theme.highlight, color: theme.text }}
              >
                <span
                  className="highlight-label"
                  style={{ color: theme.secondaryText }}
                >
                  {item.label}
                </span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Fade>
  );
}
