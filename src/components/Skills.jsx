// Skills.jsx - Interactive skills section with descriptions
// Demonstrates useState, filtering, and modern card design

import { useState } from 'react'
import './Skills.css'

function Skills({ skills }) {
  // State to track which category filter is active
  const [activeCategory, setActiveCategory] = useState('all')
  
  // Get unique categories from skills array
  const categories = ['all', ...new Set(skills.map(skill => skill.category))]
  
  // Filter skills based on selected category
  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory)

  return (
    <section id="skills" className="skills">
      <div className="container">
        
        {/* Section header */}
        <div className="skills__header">
          <span className="skills__label">My Expertise</span>
          <h2 className="skills__title">Skills & Technologies</h2>
          <p className="skills__description">
            Technologies I've worked with and the impact I've made using them.
          </p>
        </div>
        
        {/* Category filter tabs */}
        <div className="skills__filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`skills__filter-btn ${
                activeCategory === category ? 'skills__filter-btn--active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        
        {/* Skills grid */}
        <div className="skills__grid">
          {filteredSkills.map((skill, index) => (
            <article 
              key={skill.name} 
              className="skill-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card header with icon and category */}
              <div className="skill-card__header">
                <div className="skill-card__icon-wrapper">
                  <span className="skill-card__icon">{skill.icon}</span>
                </div>
                <span className="skill-card__category">{skill.category}</span>
              </div>
              
              {/* Skill name */}
              <h3 className="skill-card__name">{skill.name}</h3>
              
              {/* Description - what you've done with this skill */}
              <p className="skill-card__description">{skill.description}</p>
              
              {/* Decorative corner accent */}
              <div className="skill-card__accent"></div>
            </article>
          ))}
        </div>
        
      </div>
    </section>
  )
}

export default Skills