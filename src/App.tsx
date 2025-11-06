import { useState, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './App.css';

// Team member data
const teamMembers = [
  {
    id: 1,
    name: 'John Smith',
    role: 'Team Captain',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Lead Engineer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Mechanical Lead',
    image: 'https://randomuser.me/api/portraits/men/67.jpg',
  },
  {
    id: 4,
    name: 'Emily Rodriguez',
    role: 'Electrical Lead',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

// Sponsor logos (placeholder URLs - replace with actual sponsor logos)
const sponsors = [
  'https://via.placeholder.com/180x80?text=Sponsor+1',
  'https://via.placeholder.com/180x80?text=Sponsor+2',
  'https://via.placeholder.com/180x80?text=Sponsor+3',
  'https://via.placeholder.com/180x80?text=Sponsor+4',
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking on a nav link
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo">Purdue Rally</a>
          
          {/* Mobile menu button */}
          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          
          {/* Desktop Navigation */}
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>About Us</a></li>
            <li><a href="#team" onClick={closeMobileMenu}>Our Team</a></li>
            <li><a href="#sponsors" onClick={closeMobileMenu}>Sponsors</a></li>
            <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Purdue Indianapolis Rally Team</h1>
          <p>Pushing the limits of performance and innovation in collegiate motorsports</p>
          <div className="cta-buttons">
            <a href="#contact" className="btn">Get In Touch</a>
            <a href="#about" className="btn btn-outline">Learn More</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <div className="about-content">
            <div className="about-text">
              <h2>Driving Innovation at Purdue Indianapolis</h2>
              <p>
                The Purdue Indianapolis Rally Team is a student-led organization dedicated to designing, building, and racing high-performance rally cars. 
                Our team brings together students from various disciplines to compete in collegiate motorsports events across the country.
              </p>
              <p>
                With a focus on innovation, teamwork, and hands-on learning, we provide students with the opportunity to apply classroom knowledge to 
                real-world engineering challenges while fostering leadership and professional development.
              </p>
              <a href="#team" className="btn">Meet Our Team</a>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1593941707882-a3b01a6a0681?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                alt="Purdue Rally Team Car"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team">
        <div className="container">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">Meet the talented individuals behind Purdue Rally</p>
          
          <div className="team-members">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-member">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="sponsors">
        <div className="container">
          <h2 className="section-title">Our Sponsors</h2>
          <p className="section-subtitle">We're grateful for the support of our sponsors</p>
          
          <div className="sponsor-logos">
            {sponsors.map((sponsor, index) => (
              <img 
                key={index} 
                src={sponsor} 
                alt={`Sponsor ${index + 1}`} 
                className="sponsor-logo"
              />
            ))}
          </div>
          
          <div className="sponsor-cta">
            <p>Interested in becoming a sponsor?</p>
            <a href="#contact" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-container">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Have questions or want to get involved? Reach out to us!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <FaEnvelope />
                  <span>rally@purdue.edu</span>
                </div>
                <div className="contact-item">
                  <FaPhone />
                  <span>+1 (317) 555-0123</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>123 University Ave, Indianapolis, IN 46202</span>
                </div>
              </div>
              
              <div className="social-links">
                <a href="https://facebook.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                </a>
              </div>
            </div>
            
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Subject" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Purdue Indianapolis Rally Team. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
