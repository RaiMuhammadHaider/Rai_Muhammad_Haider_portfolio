import React, { Component } from "react";
import ExperienceCard from "../../components/experienceCard/ExperienceCard.js";
import "./ExperienceAccordion.css";

// Shows every role at once (no accordions), grouped by Work, Internships and Volunteering.
class ExperienceAccordion extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="experience-accord">
        {this.props.sections.map((section) => (
          <div className="experience-section" key={section["title"]}>
            <h2
              className="experience-section-title"
              style={{ color: theme.text }}
            >
              {section["title"]}
            </h2>
            {section["experiences"].map((experience) => (
              <ExperienceCard
                key={experience["title"] + experience["company"]}
                experience={experience}
                theme={theme}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }
}

export default ExperienceAccordion;
