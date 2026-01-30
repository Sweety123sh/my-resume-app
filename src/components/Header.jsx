// Header.jsx - Your FIRST custom component! 🎉
// This will be the navigation bar at the top of your portfolio

// We'll import the styles specific to this component
import './Header.css'

// This is a FUNCTION COMPONENT
// Notice: Component names ALWAYS start with a Capital Letter!
function Header() {
  
  // We can define variables inside our component
  const name = "Sweety Kumari Chaudhary"  // 👈 Change this to YOUR name!
  
  // The navigation links for your portfolio
  // This is an ARRAY of objects - we'll use this to generate nav items
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    // <header> is a semantic HTML5 tag - better for SEO & accessibility
    <header className="header">
      <div className="header__container">
        
        {/* Logo/Name section */}
        <a href="#" className="header__logo">
          {/* In JSX, we use curly braces {} to insert JavaScript variables */}
          {name}
          <span className="header__logo-dot">.</span>
        </a>
        
        {/* Navigation */}
        <nav className="header__nav">
          {/* 
            🧠 KEY CONCEPT: .map() method
            
            This is how we render LISTS in React!
            .map() loops through an array and returns JSX for each item.
            
            IMPORTANT: Each item needs a unique "key" prop so React 
            can efficiently track what's changed.
          */}
          {navLinks.map((link) => (
            <a 
              key={link.href}           // Unique identifier for React
              href={link.href} 
              className="header__link"
            >
              {link.label}
            </a>
          ))}
        </nav>
        
        {/* Call-to-action button */}
        <a href="#contact" className="header__cta">
          Let's Talk
        </a>
        
      </div>
    </header>
  )
}

// Don't forget to export!
export default Header
