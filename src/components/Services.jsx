import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const servicesList = [
    {
      title: "Full Stack Web Development",
      description: "Building complete, scalable web applications from scratch using the MERN stack. I handle everything from database architecture to API development and frontend integration.",
      icon: "💻",
      features: ["REST APIs", "Authentication", "E-commerce", "Dashboards"]
    },
    {
      title: "Frontend Development",
      description: "Creating pixel-perfect, highly interactive, and responsive user interfaces using React. I focus on smooth animations, clean state management, and optimal performance.",
      icon: "⚛️",
      features: ["React.js", "Tailwind CSS", "Framer Motion", "Redux"]
    },
    {
      title: "Backend Development",
      description: "Developing robust and secure server-side logic using Node.js and Express. I design efficient database schemas and ensure your application can handle heavy traffic.",
      icon: "⚙️",
      features: ["Node.js", "Express.js", "MongoDB", "JWT Auth"]
    },
    {
      title: "Mobile App Development",
      description: "Developing cross-platform mobile applications with a focus on functionality, clean UI, and seamless backend integration.",
      icon: "📱",
      features: ["React Native", "Offline Storage", "Clean UI", "API Integration"]
    },
    {
      title: "Database Management",
      description: "Designing and managing relational and non-relational databases. Ensuring data integrity, optimized queries, and secure data storage.",
      icon: "🗄️",
      features: ["MongoDB", "MySQL", "Oracle", "Schema Design"]
    },
    {
      title: "Technical Documentation",
      description: "Preparing professional technical reports, software documentation, and structured project proposals to ensure your codebase is easy to maintain.",
      icon: "📄",
      features: ["API Docs", "User Manuals", "Reports", "MS Word"]
    }
  ];

  return (
    <section id="services" className="services-section-mega">
      
      {/* Background Elements */}
      <div className="services-bg-mega">
        <div className="services-grid-pattern"></div>
        <div className="services-glow-orb"></div>
      </div>

      <div className="services-container-mega">
        
        {/* Header */}
        <motion.div 
          className="services-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="services-badge">
            <span className="badge-dot"></span> What I Offer
          </motion.div>
          <motion.h2 variants={itemVariants} className="services-title">
            My <span className="text-alpine">Services</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="services-subtitle">
            I build scalable, high-performance digital solutions tailored to your needs.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="services-grid-layout"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {servicesList.map((service, index) => (
            <ServiceCard key={index} service={service} variants={itemVariants} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

// --- Sub-Component for Mouse Tracking Glow Effect ---
const ServiceCard = ({ service, variants }) => {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      className="service-card-mega"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* The glowing border that follows the mouse */}
      <div 
        className="card-glow"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(46, 204, 113, 0.15), transparent 40%)`
        }}
      />

      <div className="card-content">
        <div className="service-icon-wrapper">
          <span className="service-icon">{service.icon}</span>
        </div>
        
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-desc">{service.description}</p>
        
        <div className="service-features">
          {service.features.map((feature, i) => (
            <span key={i} className="feature-tag">{feature}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Services;