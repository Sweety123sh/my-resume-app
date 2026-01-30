// Experience.jsx - Work experience timeline
// Displays your professional journey in a visual timeline format

import './Experience.css'

function Experience({ experiences }) {
    return (
        <section id="experience" className="experience">
            <div className="container">

                {/* Section header */}
                <div className="experience__header">
                    <span className="experience__label">My Journey</span>
                    <h2 className="experience__title">Work Experience</h2>
                    <p className="experience__description">
                        A timeline of my professional growth and the impact I've made.
                    </p>
                </div>

                {/* Timeline */}
                <div className="experience__timeline">
                    {experiences.map((exp, index) => (
                        <article
                            key={index}
                            className="timeline-item"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            {/* Timeline connector dot */}
                            <div className="timeline-item__dot"></div>

                            {/* Content card */}
                            <div className="timeline-item__content">

                                {/* Header: Company & Duration */}
                                <div className="timeline-item__header">
                                    <div>
                                        <h3 className="timeline-item__role">{exp.role}</h3>
                                        <p className="timeline-item__company">
                                            {exp.company}
                                            {exp.location && <span> • {exp.location}</span>}
                                        </p>
                                    </div>
                                    <span className="timeline-item__duration">{exp.duration}</span>
                                </div>

                                {/* Description/Achievements */}
                                <ul className="timeline-item__highlights">
                                    {exp.highlights.map((highlight, i) => (
                                        <li key={i}>{highlight}</li>
                                    ))}
                                </ul>

                                {/* Tech stack tags */}
                                {exp.technologies && (
                                    <div className="timeline-item__tech">
                                        {exp.technologies.map((tech) => (
                                            <span key={tech} className="timeline-item__tech-tag">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Experience