import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";
import "./ContactComponent.css";
import "./ContactRedesign.css";
import {
  contactPageData,
  socialMediaLinks,
  greeting,
} from "../../portfolio.js";
import PageOrb from "../../components/hero3d/PageOrb";

const ContactData = contactPageData.contactSection;
const blogSection = contactPageData.blogSection;
const addressSection = contactPageData.addressSection;

const findLink = (name) =>
  socialMediaLinks.find((item) => item.name === name)?.link;

const emailLink = findLink("Gmail");
const linkedInLink = findLink("LinkedIn");
const githubLink = findLink("Github");

class Contact extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      subject: "",
      message: "",
      isSubmitting: false,
      successMessage: "",
      errorMessage: "",
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value,
      successMessage: "",
      errorMessage: "",
    });
  };

  handleSubmit = async (event) => {
    event.preventDefault();

    const { name, email, subject, message } = this.state;
    const web3FormsApiKey = process.env.REACT_APP_WEB3FORMS_API_KEY;

    if (!name || !email || !subject || !message) {
      this.setState({
        errorMessage: "Please complete all required fields before submitting.",
      });
      return;
    }

    if (!web3FormsApiKey) {
      this.setState({
        errorMessage:
          "The contact form is not configured with a valid Web3Forms access key.",
      });
      return;
    }

    this.setState({ isSubmitting: true, errorMessage: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsApiKey,
          name,
          email,
          subject,
          message,
          from_name: "Portfolio Contact Form",
          replyto: email,
          to: "raideploy@gmail.com",
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message ||
            "We could not send your message right now. Please try again."
        );
      }

      this.setState({
        name: "",
        email: "",
        subject: "",
        message: "",
        isSubmitting: false,
        successMessage:
          "Your message has been sent successfully. I will get back to you soon.",
        errorMessage: "",
      });
    } catch (error) {
      this.setState({
        isSubmitting: false,
        errorMessage:
          error.message ||
          "Something went wrong while sending your message. Please try again.",
      });
    }
  };

  render() {
    const theme = this.props.theme;
    const {
      name,
      email,
      subject,
      message,
      isSubmitting,
      successMessage,
      errorMessage,
    } = this.state;

    return (
      <div className="contact-main">
        <PageOrb variant="gem" />
        <Header theme={theme} />

        <Fade bottom duration={1000} distance="30px">
          <section className="contact-hero">
            <div className="contact-hero-copy">
              <p className="contact-eyebrow">
                <span className="contact-eyebrow-symbol">$</span> send --to rai
              </p>
              <h1 className="contact-hero-title">{ContactData.title}</h1>
              <p className="contact-hero-text">{ContactData.description}</p>

              <div className="contact-quick-links">
                {emailLink && (
                  <a className="contact-quick primary" href={emailLink}>
                    Email me
                  </a>
                )}
                {linkedInLink && (
                  <a
                    className="contact-quick"
                    href={linkedInLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
                {githubLink && (
                  <a
                    className="contact-quick"
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
                <a
                  className="contact-quick"
                  href={greeting.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume
                </a>
              </div>
            </div>

            <form className="contact-card" onSubmit={this.handleSubmit}>
              <h2 className="contact-card-title">Send a message</h2>
              <p className="contact-card-subtitle">
                I usually reply within 24 hours.
              </p>

              <div className="contact-form-grid">
                <label className="contact-field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={this.handleChange}
                    required
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </label>
                <label className="contact-field">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={this.handleChange}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="contact-field contact-field-full">
                  <span>Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={subject}
                    onChange={this.handleChange}
                    required
                    placeholder="What is the project or role?"
                  />
                </label>
                <label className="contact-field contact-field-full">
                  <span>Message</span>
                  <textarea
                    name="message"
                    value={message}
                    onChange={this.handleChange}
                    required
                    rows="5"
                    placeholder="Share the problem, your timeline and any links."
                  />
                </label>
              </div>

              <div role="status" aria-live="polite">
                {successMessage && (
                  <p className="contact-status success">{successMessage}</p>
                )}
                {errorMessage && (
                  <p className="contact-status error">{errorMessage}</p>
                )}
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending…" : "Send message →"}
              </button>
            </form>
          </section>
        </Fade>

        <Fade bottom duration={1000} distance="30px">
          <section className="contact-info-row">
            <div className="contact-info-card">
              <span className="contact-info-label">Email</span>
              <p className="contact-info-value">
                <a className="contact-info-link" href={emailLink}>
                  raideploy@gmail.com
                </a>
              </p>
              <p className="contact-info-value">
                Write to me any time. I reply within 24 hours.
              </p>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-label">Location</span>
              <p className="contact-info-value">{addressSection.subtitle}</p>
              {addressSection.location_map_link && (
                <a
                  className="contact-info-link"
                  href={addressSection.location_map_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps →
                </a>
              )}
            </div>

            {blogSection.link && (
              <div className="contact-info-card">
                <span className="contact-info-label">{blogSection.title}</span>
                <p className="contact-info-value">{blogSection.subtitle}</p>
                <a
                  className="contact-info-link"
                  href={blogSection.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit my blog →
                </a>
              </div>
            )}
          </section>
        </Fade>

        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Contact;
