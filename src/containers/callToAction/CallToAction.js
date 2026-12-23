import React from "react";
import "./CallToAction.css";
import Button from "../../components/button/Button";
import { callToAction, greeting } from "../../portfolio";
import { Fade } from "react-reveal";

export default function CallToAction(props) {
  const theme = props.theme;
  // The buttons sit on a dark band, so their colours are swapped.
  const inverted = { ...theme, text: theme.body, body: theme.text };
  return (
    <Fade bottom duration={1500} distance="30px">
      <section
        className="cta-section"
        style={{ backgroundColor: theme.text, color: theme.body }}
      >
        <h2 className="cta-title">{callToAction.title}</h2>
        <p className="cta-text">{callToAction.text}</p>
        <div className="cta-buttons">
          <Button
            text="Contact Me"
            href="/contact"
            theme={inverted}
            className="cta-btn"
          />
          <Button
            text="View Resume"
            newTab={true}
            href={greeting.resumeLink}
            theme={inverted}
            className="cta-btn"
          />
        </div>
      </section>
    </Fade>
  );
}
