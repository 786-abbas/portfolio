import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call / Email sending
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 4 seconds
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "ghullamabbasumrbejo@gmail.com",
      link: "mailto:ghullamabbasumrbejo@gmail.com"
    },
    {
      icon: "fas fa-phone",
      title: "Phone",
      value: "0307-3136387",
      link: "tel:03073136387"
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      value: "Moro City, Pakistan",
      link: "https://maps.google.com/?q=Moro+City,Pakistan"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="contact-section-mega">
      
      {/* --- Animated Background --- */}
      <div className="contact-bg-mega">
        <div className="contact-grid-pattern"></div>
        <motion.div 
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.4, 0.2] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="contact-orb orb-top" 
        />
        <motion.div 
          animate={{ y: [0, 40, 0], opacity: [0.1, 0.3, 0.1] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="contact-orb orb-bottom" 
        />
      </div>

      <div className="contact-container-mega">
        
        {/* --- Header --- */}
        <motion.div 
          className="contact-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="contact-badge">
            <span className="badge-dot"></span> Let's Connect
          </motion.div>
          <motion.h2 variants={itemVariants} className="contact-title">
            Get In <span className="text-alpine">Touch</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="contact-subtitle">
            Have a project in mind or just want to say hi? I'm currently available for freelance work and open to new opportunities.
          </motion.p>
        </motion.div>

        <div className="contact-layout">
          
          {/* --- Left Side: Contact Info --- */}
          <motion.div 
            className="contact-info-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h3 variants={itemVariants} className="info-heading">
              Let's build something <span className="text-alpine">amazing</span> together.
            </motion.h3>
            
            <motion.div variants={itemVariants} className="info-cards-container">
              {contactInfo.map((info, index) => (
                <a href={info.link} key={index} className="info-card" target="_blank" rel="noreferrer">
                  <div className="info-icon-box">
                    <i className={info.icon}></i>
                  </div>
                  <div className="info-details">
                    <span className="info-title">{info.title}</span>
                    <span className="info-value">{info.value}</span>
                  </div>
                  <div className="info-arrow">
                    <i className="fas fa-arrow-right"></i>
                  </div>
                </a>
              ))}
            </motion.div>
            
            {/* Social Links */}
            <motion.div variants={itemVariants} className="social-links">
              <a href="https://linkedin.com/in/ghullam-abbas-mubejo-7" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
              <a href="mailto:ghullamabbasumrbejo@gmail.com" aria-label="Email"><i className="fas fa-envelope"></i></a>
            </motion.div>
          </motion.div>

          {/* --- Right Side: Contact Form --- */}
          <motion.div 
            className="contact-form-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="John Doe" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="john@example.com" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  placeholder="Hello Ghullam, I would like to discuss..." 
                  rows="5" 
                  required 
                ></textarea>
              </div>

              <button type="submit" className={`submit-btn ${isSubmitting ? 'submitting' : ''} ${submitted ? 'success' : ''}`} disabled={isSubmitting || submitted}>
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : submitted ? (
                  <span><i className="fas fa-check"></i> Message Sent!</span>
                ) : (
                  <span>Send Message <i className="fas fa-paper-plane"></i></span>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;