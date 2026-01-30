// Contact.jsx - Contact section for reaching out
// Includes contact info and call-to-action

import './Contact.css'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

function Contact({ email, phone, location, socialLinks }) {
    return (
        <section id="contact" className="contact">
            <div className="container">

                {/* Background decoration */}
                <div className="contact__bg-accent"></div>

                {/* Section header */}
                <div className="contact__header">
                    <span className="contact__label">Get In Touch</span>
                    <h2 className="contact__title">Let's Work Together</h2>
                    <p className="contact__description">
                        I'm currently open to new opportunities. Whether you have a project
                        in mind or just want to say hello, feel free to reach out!
                    </p>
                </div>

                {/* Contact content */}
                <div className="contact__content">

                    {/* Contact cards */}
                    <div className="contact__cards">

                        {/* Email card - opens Gmail compose */}
                        <a 
                            href={`https://mail.google.com/mail/?view=cm&to=${email}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card"
                        >
                            <div className="contact-card__icon">
                                <FaEnvelope />
                            </div>
                            <h3 className="contact-card__title">Email Me</h3>
                            <p className="contact-card__value">{email}</p>
                        </a>

                        {/* Phone card */}
                        <a href={`tel:${phone.replace(/\s/g, '')}`} className="contact-card">
                            <div className="contact-card__icon">
                                <FaPhone />
                            </div>
                            <h3 className="contact-card__title">Call Me</h3>
                            <p className="contact-card__value">{phone}</p>
                        </a>

                        {/* Location card */}
                        <div className="contact-card contact-card--static">
                            <div className="contact-card__icon">
                                <FaMapMarkerAlt />
                            </div>
                            <h3 className="contact-card__title">Location</h3>
                            <p className="contact-card__value">{location}</p>
                        </div>

                        {/* LinkedIn card */}
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-card"
                            >
                                <div className="contact-card__icon">
                                    {link.icon}
                                </div>
                                <h3 className="contact-card__title">{link.name}</h3>
                                <p className="contact-card__value">View Profile →</p>
                            </a>
                        ))}

                    </div>

                    {/* CTA Button - opens Gmail compose */}
                    <div className="contact__cta">
                        <a 
                            href={`https://mail.google.com/mail/?view=cm&to=${email}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact__btn"
                        >
                            Say Hello 👋
                        </a>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Contact