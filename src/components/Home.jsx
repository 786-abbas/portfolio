import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Home.css';
import profilePic from '../assets/a.png'; // This imports the image correctly

const Home = () => {
  // Typewriter Effect
  const roles = ["MERN Stack Developer", "Full Stack Engineer", "React Enthusiast", "Problem Solver"];
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleType = () => {
      const fullText = roles[roleIndex];
      
      if (!isDeleting) {
        setCurrentRole(fullText.substring(0, currentRole.length + 1));
        if (currentRole === fullText) {
          setTimeout(() => setIsDeleting(true), 2000); 
        }
      } else {
        setCurrentRole(fullText.substring(0, currentRole.length - 1));
        if (currentRole === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleType, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [currentRole, isDeleting, roleIndex, roles]);

  const skills = [
    "MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "Java / C++"
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } 
  };

  return (
    <section id="home" className="home-section">
      
      {/* Subtle Grid Background */}
      <div className="grid-overlay"></div>

      <div className="home-container">
        
        {/* --- Left Side: Text --- */}
        <motion.div 
          className="home-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="greeting">
            <span className="line"></span> Hello, I am
          </motion.p>
          
          <motion.h1 variants={itemVariants} className="hero-name">
            Ghullam Abbas
          </motion.h1>
          
          <motion.div variants={itemVariants} className="role-container">
            <span className="role-text">{currentRole}</span>
            <span className="cursor">|</span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero-desc">
            An Information Technology student specializing in building scalable web applications. 
            I turn complex problems into elegant, high-performance digital solutions using the <strong>MERN Stack</strong>.
          </motion.p>

          <motion.div variants={itemVariants} className="skills-container">
            {skills.map((skill, index) => (
              <motion.div 
                key={index} 
                className="skill-tag"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="hero-buttons">
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </motion.a>
            <motion.a 
              href={`${import.meta.env.BASE_URL}resume.pdf`} 
              download 
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.a>
          </motion.div>
        </motion.div>

        {/* --- Right Side: Image --- */}
        <motion.div 
          className="home-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          <motion.div 
            className="image-container"
            animate={{ y: [0, -15, 0] }} // Floating effect
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="image-border"></div>
            {/* FIXED IMAGE LINK - Now using the imported variable! */}
            <img src={profilePic} alt="Ghullam Abbas" className="profile-img" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Home;