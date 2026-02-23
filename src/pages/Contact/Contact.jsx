import React, { useState } from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <div className="contact">
      {/* left side */}
      <div className="contact-left">
        <h1>Get in Touch</h1>

        <h4>I'd like to hear from you!</h4>

        <p>
          If you have any inquiries or just want to say hi, please use the
          contact form!
        </p>

        <div className="contact-email">
          <FaEnvelope />
          <span>support@apiverse.com</span>
        </div>

        <div className="contact-social">
          <FaInstagram className="social-icon" />
          <FaFacebook className="social-icon" />
          <FaLinkedin className="social-icon" />
        </div>
      </div>

      {/* right side */}
      <form className="contact-form-min" onSubmit={handleSubmit}>
        <div className="name-row">
          <input
            name="fname"
            placeholder="First Name"
            onChange={handleChange}
          />
          <input name="lname" placeholder="Last Name" onChange={handleChange} />
        </div>

        <input name="email" placeholder="Enter your email" onChange={handleChange} />

        <textarea
          name="message"
          placeholder="Message..."
          rows="5"
          onChange={handleChange}
        />

        <button>Send</button>
      </form>
    </div>
  );
};

export default Contact;
