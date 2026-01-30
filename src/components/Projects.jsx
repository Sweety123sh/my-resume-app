// Projects.jsx - Portfolio projects showcase
// Displays your best work with images, descriptions, and links

import './Projects.css'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

function Projects({ projects }) {
    return (
        <section id="projects" className="projects">
            <div className="container">

                {/* Section header */}
                <div className="projects__header">
                    <span className="projects__label">My Work</span>
                    <h2 className="projects__title">Featured Projects</h2>
                    <p className="projects__description">
                        A selection of projects I've built, from concept to deployment.
                    </p>
                </div>

                {/* Projects grid */}
                <div className="projects__grid">
                    {projects.map((project, index) => (
                        <article
                            key={project.title}
                            className="project-card"
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            {/* Project image */}
                            <div className="project-card__image">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                />
                                <div className="project-card__overlay">
                                    <div className="project-card__links">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-card__link"
                                                aria-label="View GitHub repository"
                                            >
                                                <FaGithub />
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-card__link"
                                                aria-label="View live project"
                                            >
                                                <FaExternalLinkAlt />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Project info */}
                            <div className="project-card__content">
                                <h3 className="project-card__title">{project.title}</h3>
                                <p className="project-card__description">{project.description}</p>

                                {/* Tech stack */}
                                <div className="project-card__tech">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="project-card__tech-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Projects