import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import { Fade } from "react-reveal";
import FeelingProud from "./FeelingProud";

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1 className="greeting-text" style={{ color: theme.text }}>
                {greeting.title}
              </h1>
              {greeting.role && (
                <p className="greeting-role" style={{ color: theme.text }}>
                  {greeting.role}
                </p>
              )}
              {greeting.nickname && (
                <h2 className="greeting-nickname" style={{ color: theme.text }}>
                  ( {greeting.nickname} )
                </h2>
              )}
              <p
                className="greeting-text-p subTitle"
                style={{ color: theme.secondaryText }}
              >
                {greeting.subTitle}
              </p>
              <SocialMedia theme={theme} />
              <div className="button-greeting-div">
                <Button
                  text="View Resume"
                  newTab={true}
                  href={greeting.resumeLink}
                  theme={theme}
                  className="greeting-cta"
                />
                <Button
                  text="Contact Me"
                  href="/contact"
                  theme={theme}
                  className="greeting-cta"
                />
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            {/* <img
							alt="saad sitting on table"
							src={require("../../assets/images/feelingProud.svg")}
						></img> */}
            <FeelingProud theme={theme} />
          </div>
        </div>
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
