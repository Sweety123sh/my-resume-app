// Hero.jsx - The impressive intro section of your portfolio
// This component demonstrates how to use PROPS!

import './Hero.css'

// Notice the { } in the parameter - this is DESTRUCTURING
// Instead of writing props.name, props.title, etc.
// We extract them directly: { name, title, tagline, ... }
function Hero({ name, title, tagline, socialLinks }) {

    return (
        <section id="about" className="hero">
            <div className="hero__container">

                {/* Background decoration */}
                <div className="hero__bg-accent"></div>

                {/* Main content */}
                <div className="hero__content">

                    {/* Greeting */}
                    <p className="hero__greeting">Hello, I'm</p>

                    {/* Name - using the prop passed from App.jsx */}
                    <h1 className="hero__name">{name}</h1>

                    {/* Title/Role - another prop */}
                    <h2 className="hero__title">{title}</h2>

                    {/* Tagline - yet another prop */}
                    <p className="hero__tagline">{tagline}</p>

                    {/* Action buttons */}
                    <div className="hero__actions">
                        <a href="#projects" className="hero__btn hero__btn--primary">
                            View My Work
                        </a>
                        <a href="#contact" className="hero__btn hero__btn--secondary">
                            Get In Touch
                        </a>
                    </div>

                    {/* Social links - we'll map through the array prop */}
                    <div className="hero__social">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero__social-link"
                                aria-label={link.name}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                </div>

            </div>

            {/* Scroll indicator */}
            <div className="hero__scroll">
                <span>Scroll to explore</span>
                <div className="hero__scroll-line"></div>
            </div>
        </section>
    )
}

export default Hero