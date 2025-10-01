import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_zuxn30z",   // Lấy trong Dashboard EmailJS
        "template_pl4w78l",  // Lấy trong Template
        formData,
        "ZKwWt_AOW6ZCHSCUS"    // Public Key
      )
      .then(
        () => {
          alert("✅ Gửi email thành công!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("❌ Lỗi gửi email:", error);
          alert("Không thể gửi, vui lòng thử lại.");
        }
      );
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Liên hệ</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Thông tin liên hệ </h3>
            <div className="contact-item">
              <strong>Email:</strong> thatthanh888@gmail.com
            </div>
            <div className="contact-item">
              <strong>SĐT:</strong> 0797048436
            </div>
            <div className="contact-item">
              <strong>Địa chỉ:</strong> Thành phố Huế
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;