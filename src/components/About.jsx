import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  // Animation variants for scroll reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" className="about-section">
      
      {/* Animated Background Elements */}
      <div className="about-bg-animation">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, 40, 0], y: [0, -40, 0] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="green-orb orb-top" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], x: [0, -30, 0], y: [0, 50, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="green-orb orb-bottom" 
        />
        <div className="about-grid-overlay"></div>
      </div>

      <div className="about-container">
        
        {/* Section Header */}
        <motion.div 
          className="about-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            About <span className="text-green">Me</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="title-line"></motion.div>
        </motion.div>

        <div className="about-content-grid">
          
          {/* Left Side: Bio */}
          <motion.div 
            className="about-bio"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h3 variants={itemVariants} className="bio-title">
              A passionate developer turning ideas into <span className="text-green">digital reality.</span>
            </motion.h3>
            
            <motion.p variants={itemVariants} className="bio-text">
              I am a dedicated Information Technology student and Full Stack Developer based in Pakistan. 
              I love the challenge of solving complex problems—whether that's optimizing a database query, 
              designing a clean mobile UI, or building a scalable backend API.
            </motion.p>
            
            <motion.p variants={itemVariants} className="bio-text">
              With hands-on experience across the full development cycle, I enjoy bridging the gap 
              between backend logic and user-friendly design to create seamless digital experiences 
              using the <strong>MERN Stack</strong>.
            </motion.p>
          </motion.div>

          {/* Right Side: Education Timeline */}
          <motion.div 
            className="about-timeline"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Feb 2024 - Present</span>
                <h4>Bachelor of Science in Information Technology</h4>
                <p>University of Sindh, Jamshoro</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">June 2024 - July 2025</span>
                <h4>Bachelor of Science (BSc)</h4>
                <p>Shaheed Benazir Bhutto University, Nawabshah</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Aug 2020 - May 2022</span>
                <h4>Intermediate</h4>
                <p>Govt Higher Secondary School Sadhuja</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;