import React from 'react'

const Contact = () => {
  return (
    <section className="contact" id="contact">
    {/* ========== Contact Info (Start) ========== */}
    <div className="contact-info">
      <div className="info-item">
        <i className="fa-solid fa-phone-flip" />
        <div className="content">
          <h3>contact</h3>
          <p>+672-456-893</p>
          <p>+342-254-895</p>
        </div>
      </div>
      <div className="info-item">
        <i className="fa-solid fa-envelope" />
        <div className="content">
          <h3>Email</h3>
          <p className="gmail">abc@gmail.com</p>
          <p className="gmail">xyz@gmail.com</p>
        </div>
      </div>
      <div className="info-item">
        <i className="fa-solid fa-location-dot" />
        <div className="content">
          <h3>address</h3>
          <p>karachi, pakistan</p>
        </div>
      </div>
    </div>
    {/* ========== Contact Info (End) ========== */}
    {/* ========== Contact Content (Start) ========== */}
    <div className="box-container linear-bg">
      {/* Contact Form (Start) */}
      <div className="contact-container">
        <h3>get in touch</h3>
        <form method="post" className="dark-form" id="contact-form">
          <div className="input-box">
            <input
              type="text"
              name="name"
              className="box"
              id="name"
              placeholder="name"
              required=""
            />
            <input
              type="email"
              name="email"
              className="box"
              id="email"
              placeholder="email"
              required=""
            />
          </div>
          <input
            type="text"
            name="subject"
            className="box"
            id="subject"
            placeholder="subject"
            required=""
          />
          <textarea
            cols={30}
            rows={10}
            name="comment"
            className="box"
            id="comment"
            placeholder="message"
            defaultValue={""}
          />
          <button type="submit" className="btn-2" name="submit" id="submit">
            submit
          </button>
          <span className="alert" id="msg" />
        </form>
      </div>
      {/* Contact Form (End) */}
      {/* Google Map (Start) */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d924234.6303368191!2d66.59494515823903!3d25.193389461148573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1645287442276!5m2!1sen!2s"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      />
      {/* Google Map (End) */}
      <div className="image">
        <img src="../../assets/images/Logo/Logo.png" alt="logo" />
      </div>
    </div>
    {/* ========== Contact Content (End) ============ */}
  </section>
  
  )
}

export default Contact
