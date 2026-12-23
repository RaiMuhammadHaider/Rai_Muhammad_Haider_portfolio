import React from "react";
import "./HelpSection.css";
import { howIHelp } from "../../portfolio";
import { Fade } from "react-reveal";

export default function HelpSection(props) {
  const theme = props.theme;
  return (
    <section className="help-section" id="help">
      <Fade bottom duration={1500} distance="30px">
        <h2 className="help-title" style={{ color: theme.text }}>
          How I can help
        </h2>
        <p className="help-intro" style={{ color: theme.secondaryText }}>
          {howIHelp.intro}
        </p>
        <div className="help-grid">
          {howIHelp.items.map((item) => (
            <div
              className="help-card"
              key={item.title}
              style={{ backgroundColor: theme.highlight, color: theme.text }}
            >
              <span className="help-number" style={{ color: theme.text }}>
                {item.number}
              </span>
              <h3 className="help-card-title">{item.title}</h3>
              <p className="help-card-text" style={{ color: theme.text }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
}
