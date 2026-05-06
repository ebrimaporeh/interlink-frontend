import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaHome, 
  FaSearch, 
  FaArrowLeft, 
  FaExclamationTriangle,
  FaQuestionCircle,
  FaCompass,
  FaEnvelope,
  FaBook,
  FaUsers
} from 'react-icons/fa';

export default function NotFoundPage() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, 0, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const suggestedPages = [
    { path: "/", label: "Home", icon: FaHome, color: "#083750" },
    { path: "/courses", label: "Courses", icon: FaBook, color: "#0a4565" },
    { path: "/about", label: "About Us", icon: FaUsers, color: "#94BDD1" },
    { path: "/contact", label: "Contact", icon: FaEnvelope, color: "#6a9db0" }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-[5%] py-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated 404 Number */}
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="relative mb-8"
        >
          <motion.div
            variants={pulseVariants}
            animate="animate"
            className="text-[150px] md:text-[200px] font-bold leading-none"
            style={{ 
              fontFamily: "'DM Serif Display', serif",
              background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}
          >
            404
          </motion.div>
          
          {/* Decorative circles */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 rounded-full"
            style={{ 
              background: "radial-gradient(circle, rgba(148,189,209,0.1) 0%, rgba(148,189,209,0) 70%)",
              zIndex: -1
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "var(--accent-light)" }}>
              <FaExclamationTriangle size={14} style={{ color: "var(--primary)" }} />
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--primary)" }}>
                Page Not Found
              </span>
            </div>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}
          >
            Oops! Looks Like You're Lost
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-base md:text-lg mb-8 max-w-lg mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track!
          </motion.p>

        

          {/* Suggested Pages */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-lg font-semibold mb-4 flex items-center justify-center gap-2" style={{ color: "var(--primary)" }}>
              <FaCompass size={18} />
              Where would you like to go?
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {suggestedPages.map((page, index) => {
                const Icon = page.icon;
                return (
                  <motion.div
                    key={page.path}
                    custom={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to={page.path}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all"
                      style={{ 
                        background: "var(--white)", 
                        border: "1px solid var(--border)",
                        color: "var(--primary)"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = page.color;
                        e.currentTarget.style.color = "white";
                        e.currentTarget.style.borderColor = page.color;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "var(--white)";
                        e.currentTarget.style.color = "var(--primary)";
                        e.currentTarget.style.borderColor = "var(--border)";
                      }}
                    >
                      <Icon size={14} />
                      {page.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                style={{ background: "var(--primary)", color: "var(--accent)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
              >
                <FaHome size={16} />
                Back to Home
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                style={{ border: "1px solid var(--border)", color: "var(--primary)", background: "var(--white)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--white)"; }}
              >
                <FaArrowLeft size={16} />
                Go Back
              </Link>
            </motion.div>
          </motion.div>

          {/* Fun Facts / Help Section */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 p-6 rounded-2xl"
            style={{ 
              background: "var(--white)", 
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <FaQuestionCircle size={20} style={{ color: "var(--accent)" }} />
              <h3 className="font-semibold" style={{ color: "var(--primary)" }}>Need Help?</h3>
            </div>
            <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>
              If you believe this is an error, please contact our support team.
            </p>
            <Link 
              to="/contact" 
              className="text-sm font-semibold inline-flex items-center gap-1 transition-all hover:gap-2"
              style={{ color: "var(--primary)" }}
            >
              Contact Support <FaArrowLeft size={12} className="rotate-180" />
            </Link>
          </motion.div>

          {/* Animated Background Elements */}
          <motion.div
            className="fixed top-20 left-10 w-32 h-32 rounded-full opacity-10 pointer-events-none"
            style={{ background: "var(--primary)" }}
            animate={{
              scale: [1, 1.5, 1],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <motion.div
            className="fixed bottom-20 right-10 w-40 h-40 rounded-full opacity-10 pointer-events-none"
            style={{ background: "var(--accent)" }}
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -40, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />

          <motion.div
            className="fixed top-1/3 right-20 w-24 h-24 rounded-full opacity-5 pointer-events-none"
            style={{ background: "var(--primary)" }}
            animate={{
              scale: [1, 1.4, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}