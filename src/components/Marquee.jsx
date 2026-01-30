// Marquee.jsx - Scrolling text banner like Olha's site

import './Marquee.css'

function Marquee({ text }) {
  // Repeat text multiple times for seamless scroll
  const repeatedText = Array(4).fill(text).join(' • ')
  
  return (
    <div className="marquee">
      <div className="marquee__track">
        <span className="marquee__text">{repeatedText}</span>
        <span className="marquee__text">{repeatedText}</span>
      </div>
    </div>
  )
}

export default Marquee
