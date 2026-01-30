// Footer.jsx - Site footer with links and copyright

import './Footer.css'
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa'

function Footer({ name, socialLinks }) {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">

                <div className="footer__content">

                    {/* Logo/Name */}
                    <a href="#" className="footer__logo">
                        {name.split(' ')[0]}
                        <span className="footer__logo-dot">.</span>
                    </a>

                    {/* Navigation */}
                    <nav className="footer__nav">
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#experience">Experience</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </nav>

                    {/* Social links */}
                    <div className="footer__social">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.name}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                </div>

                {/* Divider */}
                <div className="footer__divider"></div>

                {/* Copyright */}
                <div className="footer__bottom">
                    <p>
                        © {currentYear} {name}. All rights reserved.
                    </p>
                    <p className="footer__made-with">
                        Made with <FaHeart className="footer__heart" /> using React
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer