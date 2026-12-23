import React, { Component } from "react";
import "./Skills.css";
import "./ServicesRedesign.css";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import { skills } from "../../portfolio";
import { Fade } from "react-reveal";
import DataScienceImg from "./DataScienceImg";
import FullStackImg from "./FullStackImg";
import CloudInfraImg from "./CloudInfraImg";
import DesignImg from "./DesignImg";

function GetSkillSvg(props) {
  if (props.fileName === "DataScienceImg")
    return <DataScienceImg theme={props.theme} />;
  else if (props.fileName === "FullStackImg")
    return <FullStackImg theme={props.theme} />;
  else if (props.fileName === "CloudInfraImg")
    return <CloudInfraImg theme={props.theme} />;
  return <DesignImg theme={props.theme} />;
}

// Content lines start with a lightning emoji; the card draws its own accent instead.
const cleanLine = (text) => text.replace(/^⚡\s*/, "");

class SkillSection extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="services-grid">
        {skills.data.map((skill, i) => {
          return (
            <Fade
              bottom
              duration={1200}
              delay={i * 120}
              distance="24px"
              key={i}
            >
              <article className="service-card">
                <div className="service-card-top">
                  <span className="service-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="service-title">{skill.title}</h2>
                </div>
                <div className="service-illustration">
                  <GetSkillSvg fileName={skill.fileName} theme={theme} />
                </div>
                <div className="service-tools">
                  <SoftwareSkill logos={skill.softwareSkills} />
                </div>
                <ul className="service-points">
                  {skill.skills.map((line, idx) => (
                    <li key={idx}>{cleanLine(line)}</li>
                  ))}
                </ul>
              </article>
            </Fade>
          );
        })}
      </div>
    );
  }
}

export default SkillSection;
