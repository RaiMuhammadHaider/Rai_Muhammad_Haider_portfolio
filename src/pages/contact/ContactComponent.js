import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import BlogsImg from "./BlogsImg";
import AddressImg from "./AddressImg";
import { Fade } from "react-reveal";
import "./ContactComponent.css";
import { contactPageData } from "../../portfolio.js";

const ContactData = contactPageData.contactSection;
const blogSection = contactPageData.blogSection;
const addressSection = contactPageData.addressSection;
const phoneSection = contactPageData.phoneSection;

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
          to: "raimuhammadalihaider@gmail.com",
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
        <Header theme={theme} />
        <div className="basic-contact">
          <Fade bottom duration={1000} distance="40px">
            <div className="contact-heading-div">
              <div className="contact-heading-img-div">
                <img
                  src={require(`../../assets/images/${ContactData["profile_image_path"]}`)}
                  alt=""
                />
              </div>
              <div className="contact-heading-text-div">
                <h1
                  className="contact-heading-text"
                  style={{ color: theme.text }}
                >
                  {ContactData["title"]}
                </h1>
                <p
                  className="contact-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {ContactData["description"]}
                </p>
                <SocialMedia theme={theme} />
                <div className="resume-btn-div">
                  <Button
                    text="See My Resume"
                    href="/resume"
                    theme={theme}
                  />
                </div>
              </div>
            </div>
          </Fade>
          <Fade bottom duration={1000} distance="40px">
            <div className="blog-heading-div">
              <div className="blog-heading-text-div">
                <h1 className="blog-heading-text" style={{ color: theme.text }}>
                  {blogSection["title"]}
                </h1>
                <p
                  className="blog-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {blogSection["subtitle"]}
                </p>
                <div className="blogsite-btn-div">
                  <Button
                    text="Visit My Blogsite"
                    newTab={true}
                    href={blogSection.link}
                    theme={theme}
                  />
                </div>
              </div>
              <div className="blog-heading-img-div">
                {/* <img
											src={require(`../../assets/images/${blogSection["avatar_image_path"]}`)}
											alt=""
										/> */}
                <BlogsImg theme={theme} />
              </div>
            </div>
          </Fade>
          <Fade bottom duration={1000} distance="40px">
            <div className="address-heading-div">
              <div className="contact-heading-img-div">
                {/* <img
											src={require(`../../assets/images/${addressSection["avatar_image_path"]}`)}
											alt=""
										/> */}
                <AddressImg theme={theme} />
              </div>
              <div className="address-heading-text-div">
                <h1
                  className="address-heading-text"
                  style={{ color: theme.text }}
                >
                  {addressSection["title"]}
                </h1>
                <p
                  className="contact-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {addressSection["subtitle"]}
                </p>
                <h1
                  className="address-heading-text"
                  style={{ color: theme.text }}
                >
                  {phoneSection["title"]}
                </h1>
                <p
                  className="contact-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {phoneSection["subtitle"]}
                </p>
                <div className="address-btn-div">
                  <Button
                    text="Visit on Google Maps"
                    newTab={true}
                    href={addressSection.location_map_link}
                    theme={theme}
                  />
                </div>
              </div>
            </div>
          </Fade>
          <Fade bottom duration={1000} distance="40px">
            <div className="contact-form-section">
              <div className="contact-form-inner">
                <h1 className="contact-form-title" style={{ color: theme.text }}>
                  Contact Us
                </h1>
                <p
                  className="contact-form-subtitle subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  Send a quick message and I’ll get back to you as soon as possible.
                </p>
                <form className="contact-form" onSubmit={this.handleSubmit}>
                  <div className="contact-form-grid">
                    <label className="contact-field">
                      <span>Name</span>
                      <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={this.handleChange}
                        required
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
                        placeholder="How can I help?"
                      />
                    </label>
                    <label className="contact-field contact-field-full">
                      <span>Message</span>
                      <textarea
                        name="message"
                        value={message}
                        onChange={this.handleChange}
                        required
                        rows="6"
                        placeholder="Write your message here"
                      />
                    </label>
                  </div>

                  {successMessage && (
                    <div className="contact-form-status success-message">
                      {successMessage}
                    </div>
                  )}

                  {errorMessage && (
                    <div className="contact-form-status error-message">
                      {errorMessage}
                    </div>
                  )}

                  <div className="contact-form-actions">
                    <button
                      type="submit"
                      className="contact-submit-btn"
                      disabled={isSubmitting}
                      style={{
                        color: theme.body,
                        backgroundColor: theme.text,
                        border: `solid 1px ${theme.text}`,
                      }}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </Fade>
        </div>
        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Contact;