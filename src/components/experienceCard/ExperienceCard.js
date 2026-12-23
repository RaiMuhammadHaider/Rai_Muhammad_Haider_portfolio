import React, { Component } from "react";
import "./ExperienceCard.css";
import { Fade } from "react-reveal";

class ExperienceCard extends Component {
  render() {
    const experience = this.props.experience;
    const theme = this.props.theme;
    const highlights = experience["highlights"] || [];
    return (
      <Fade bottom duration={1200} distance="24px">
        <article
          className="experience-card"
          style={{ backgroundColor: theme.body, color: theme.text }}
        >
          <div className="experience-card-top">
            <img
              className="experience-card-logo"
              src={require(`../../assets/images/${experience["logo_path"]}`)}
              alt=""
            />
            <div className="experience-card-main">
              <h3
                className="experience-card-title"
                style={{ color: theme.text }}
              >
                {experience["title"]}
              </h3>
              <p
                className="experience-card-company"
                style={{ color: theme.text }}
              >
                <a
                  href={experience["company_url"]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {experience["company"]}
                </a>
              </p>
              <p
                className="experience-card-meta"
                style={{ color: theme.secondaryText }}
              >
                {experience["location"]}
              </p>
            </div>
            <span
              className="experience-card-duration"
              style={{ backgroundColor: theme.headerColor, color: theme.text }}
            >
              {experience["duration"]}
            </span>
          </div>
          {highlights.length > 0 ? (
            <ul
              className="experience-card-highlights"
              style={{ color: theme.text }}
            >
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p
              className="experience-card-description"
              style={{ color: theme.text }}
            >
              {experience["description"]}
            </p>
          )}
        </article>
      </Fade>
    );
  }
}

export default ExperienceCard;
