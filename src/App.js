import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import house from './assets/download.jpeg'
import cement from './assets/cement.jpeg'
import logo from './assets/log1.jpeg'

// Add this at the top of your App.js file, after imports
const OWNER_EMAIL = "elbangstellyn@gmail.com";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    quantity: '',
    deliveryAddress: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form submission
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create email with form data
    const mailtoLink = `mailto:${OWNER_EMAIL}?subject=Booking Request&body=
Name: ${formData.name}%0D%0A
Phone: ${formData.phone}%0D%0A
Email: ${formData.email}%0D%0A
Service: ${formData.service}%0D%0A
Quantity: ${formData.quantity}%0D%0A
Delivery Address: ${formData.deliveryAddress}%0D%0A
Message: ${formData.message}`;
    
    window.location.href = mailtoLink;
    
    // Show success message
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        quantity: '',
        deliveryAddress: '',
        message: ''
      });
    }, 3000);
  };

  const handleScrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="De-Great Ventures Logo" />
          <div className="logo-text">
            <h1>DE-GREAT VENTURES</h1>
            <p>Building Construction</p>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => handleScrollToSection('home')}>Home</a>
          <a href="#services" className={activeSection === 'services' ? 'active' : ''} onClick={() => handleScrollToSection('services')}>Services</a>
          <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => handleScrollToSection('about')}>About Us</a>
          <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => handleScrollToSection('contact')}>Contact</a>
        </nav>

        {/* Mobile Menu Button - Hamburger or Cancel */}
        <button 
          className={`menu-toggle ${isMenuOpen ? 'cancel' : ''}`} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <span className="bar">✕</span>
          ) : (
            <>
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </>
          )}
        </button>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile">
            <a href="#home" onClick={() => handleScrollToSection('home')}>Home</a>
            <a href="#services" onClick={() => handleScrollToSection('services')}>Services</a>
            <a href="#about" onClick={() => handleScrollToSection('about')}>About Us</a>
            <a href="#contact" onClick={() => handleScrollToSection('contact')}>Contact</a>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Quality Building Materials for Your Projects</h2>
          <p>We offer the best quality and affordable building materials with nationwide delivery.</p>
          <button className="btn-primary" onClick={() => handleScrollToSection('contact')}>
            Book Now
          </button>
        </div>
        <div className="hero-image">
          <img src={house} alt="Building Materials" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>High-quality construction materials for all your building needs</p>
        </div>
        <div className="services-grid">
          <div className="service-item">
            <div className="service-icon">🏗️</div>
            <h3>POP Cement</h3>
            <p>High-quality plaster of Paris for all your construction needs.</p>
          </div>
          <div className="service-item">
            <div className="service-icon">🧽</div>
            <h3>POP Sponge (Filas)</h3>
            <p>Specially sorted filas for smooth finishing and professional results.</p>
          </div>
          <div className="service-item">
            <div className="service-icon">🎨</div>
            <h3>Screeding Paint</h3>
            <p>Waterproof screeding paint for durable and long-lasting surfaces.</p>
          </div>
          <div className="service-item">
            <div className="service-icon">📦</div>
            <h3>Building Materials</h3>
            <p>A wide range of construction materials to meet all your project requirements.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="section-header">
          <h2>About Us</h2>
          <p>Learn more about our company and services</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>We offer the best quality & affordable Pop Cement, specially sorted filas, waterproof screeding paint, and other Pop accessories. We deliver nationwide.</p>
            
            <div className="company-info">
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone:</strong>
                  <p>09012084835</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Address:</strong>
                  <p>L Matt 5 Building Materials<br />Ogidi Anambra State</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🌐</span>
                <div>
                  <strong>Website:</strong>
                  <p>Degreatventures.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src={cement} alt="NICEN Plaster of Paris" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Get in touch with us through any of these methods</p>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <div>
                <h3>Call Us</h3>
                <p><a href="tel:+2349012084835">09012084835</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">💬</div>
              <div>
                <h3>WhatsApp</h3>
                <p><a href="https://wa.me/2349012084835" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email Us</h3>
                <p><a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a></p>
              </div>
            </div>
          </div>
          
          <div className="booking-container">
            <h3>Book Your Order Now</h3>
            {isSubmitted ? (
              <div className="success-message">
                <h4>Thank you for your order!</h4>
                <p>We will contact you shortly to confirm your booking.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="service">Service Required *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="pop-cement">POP Cement</option>
                    <option value="pop-sponge">POP Sponge (Filas)</option>
                    <option value="screeding-paint">Screeding Paint</option>
                    <option value="building-materials">Building Materials</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="quantity">Quantity Needed *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="deliveryAddress">Delivery Address *</label>
                  <textarea
                    id="deliveryAddress"
                    name="deliveryAddress"
                    value={formData.deliveryAddress}
                    onChange={handleChange}
                    rows="3"
                    required
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Additional Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                  ></textarea>
                </div>
                
                <button type="submit" className="btn-primary">Submit Booking</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h3>De-Great Ventures</h3>
            <p>Providing quality building materials for construction projects across Nigeria.</p>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <p>📞 09012084835</p>
            <p>📍 L Matt 5 Building Materials, Ogidi Anambra State</p>
            <p>🌐 Degreatventures.com</p>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} De-Great Ventures. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;