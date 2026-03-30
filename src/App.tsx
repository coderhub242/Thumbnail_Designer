import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';

// Smooth scroll hook
const useSmoothScroll = () => {
  const [activeSection, setActiveSection] = useState('hero');
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { activeSection, setActiveSection, scrollToSection };
};

// Navigation Component
const Navigation = ({ scrollToSection }: { scrollToSection: (id: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/90 backdrop-blur-xl py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-light tracking-[0.3em] text-white cursor-pointer"
          onClick={() => scrollToSection('hero')}
        >
          A<span className="text-amber-400">.</span>C
        </motion.div>
        
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              onClick={() => scrollToSection(item.id)}
              className="text-sm tracking-[0.2em] text-white/70 hover:text-amber-400 transition-colors duration-300 uppercase"
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-sm tracking-[0.2em] text-white/70 hover:text-amber-400 transition-colors uppercase py-2"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Hero Section
const HeroSection = ({ scrollToSection }: { scrollToSection: (id: string) => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative h-screen overflow-hidden bg-black">
      {/* Animated gradient background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-amber-400/5 blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-600/5 blur-[100px]" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-center items-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-amber-400/80 tracking-[0.4em] text-sm uppercase mb-6"
        >
          Creative Director & Designer
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-white text-center tracking-tight leading-tight"
        >
          Alexandra <span className="font-semibold">Chen</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 text-white/50 text-lg md:text-xl max-w-xl text-center font-light leading-relaxed"
        >
          Crafting premium visual experiences for luxury brands worldwide
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => scrollToSection('work')}
          className="mt-12 group flex items-center gap-3 text-white/60 hover:text-amber-400 transition-colors"
        >
          <span className="text-sm tracking-[0.3em] uppercase">View Work</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-20 bg-gradient-to-b from-amber-400/50 to-transparent" />
      </motion.div>
    </section>
  );
};

// Work/Portfolio Section
const WorkSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      id: 1,
      title: "Maison Lumière",
      category: "Brand Identity",
      image: "https://images.unsplash.com/photo-1636955816868-fcb881e57954?w=800&q=80",
      description: "Luxury fashion house rebrand"
    },
    {
      id: 2,
      title: "Noir Magazine",
      category: "Editorial Design",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
      description: "Premium editorial experience"
    },
    {
      id: 3,
      title: "Aurum Watches",
      category: "Visual Identity",
      image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
      description: "Swiss timepiece brand design"
    },
    {
      id: 4,
      title: "Velvet Cosmetics",
      category: "Packaging Design",
      image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
      description: "Premium beauty packaging"
    },
    {
      id: 5,
      title: "Atelier Studio",
      category: "Digital Experience",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
      description: "Immersive web presence"
    },
    {
      id: 6,
      title: "Crystal Residences",
      category: "Brand Strategy",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      description: "Luxury real estate branding"
    }
  ];

  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="work" className="py-32 bg-zinc-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="text-amber-400/80 tracking-[0.4em] text-sm uppercase mb-4">Portfolio</p>
          <h2 className="text-4xl md:text-6xl font-light text-white">
            Selected <span className="font-semibold">Works</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative aspect-[4/3] overflow-hidden cursor-pointer"
            >
              <motion.div
                animate={{
                  scale: hoveredId === project.id ? 1.1 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              </motion.div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: hoveredId === project.id ? 0 : 20,
                    opacity: hoveredId === project.id ? 1 : 0 
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-amber-400 text-sm tracking-[0.2em] uppercase mb-2">{project.category}</p>
                  <h3 className="text-2xl md:text-3xl font-light text-white mb-2">{project.title}</h3>
                  <p className="text-white/60 font-light">{project.description}</p>
                </motion.div>

                <motion.div
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ 
                    y: hoveredId === project.id ? -20 : 0,
                    opacity: hoveredId === project.id ? 0 : 1 
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-8 left-8"
                >
                  <p className="text-amber-400 text-sm tracking-[0.2em] uppercase mb-1">{project.category}</p>
                  <h3 className="text-2xl font-light text-white">{project.title}</h3>
                </motion.div>
              </div>

              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: hoveredId === project.id ? 0 : '-100%' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-400/3 blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Alexandra Chen"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -right-6 w-32 h-32 border border-amber-400/30"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-amber-400/80 tracking-[0.4em] text-sm uppercase mb-4">About</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
              The Art of <span className="font-semibold">Design</span>
            </h2>
            
            <div className="space-y-6 text-white/60 font-light leading-relaxed">
              <p>
                With over a decade of experience in luxury brand design, I've had the privilege of shaping visual identities for some of the world's most prestigious houses.
              </p>
              <p>
                My approach blends timeless elegance with contemporary vision, creating designs that transcend trends and establish lasting impressions. Every project is an opportunity to elevate a brand's essence through meticulous craft and strategic thinking.
              </p>
              <p>
                Based in New York, I collaborate with global clients who share my commitment to excellence and appreciation for the finer details that distinguish extraordinary work.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { number: "12+", label: "Years Experience" },
                { number: "200+", label: "Projects Completed" },
                { number: "50+", label: "Luxury Brands" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <p className="text-3xl md:text-4xl font-light text-white mb-1">{stat.number}</p>
                  <p className="text-white/40 text-sm tracking-wider uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: "Brand Identity",
      description: "Complete visual identity systems that capture your brand's essence and resonate with discerning audiences."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Art Direction",
      description: "Strategic creative vision that guides photography, styling, and visual storytelling across all touchpoints."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Editorial Design",
      description: "Sophisticated layouts for magazines, books, and publications that command attention and respect."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: "Packaging Design",
      description: "Luxurious packaging experiences that elevate products and create memorable unboxing moments."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Digital Experience",
      description: "Immersive web designs and digital interfaces that captivate and convert high-end clientele."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      title: "Consulting",
      description: "Strategic brand consulting to help luxury businesses define and refine their visual presence."
    }
  ];

  return (
    <section id="services" className="py-32 bg-zinc-950 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-amber-400/80 tracking-[0.4em] text-sm uppercase mb-4">Services</p>
          <h2 className="text-4xl md:text-6xl font-light text-white">
            What I <span className="font-semibold">Offer</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 border border-white/10 hover:border-amber-400/30 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="text-amber-400/70 group-hover:text-amber-400 transition-colors duration-300 mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-light text-white mb-3">{service.title}</h3>
                <p className="text-white/50 font-light leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden" ref={ref}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-amber-400/5 blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-amber-400/80 tracking-[0.4em] text-sm uppercase mb-4">Contact</p>
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Let's Create <span className="font-semibold">Together</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto font-light">
            Ready to elevate your brand? I'd love to hear about your vision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-400 text-white placeholder:text-white/30 outline-none transition-colors font-light"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-400 text-white placeholder:text-white/30 outline-none transition-colors font-light"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-400 text-white placeholder:text-white/30 outline-none transition-colors font-light"
            />
            <textarea
              placeholder="Tell me about your project..."
              rows={4}
              className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-amber-400 text-white placeholder:text-white/30 outline-none transition-colors font-light resize-none"
            />
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-amber-400 text-black font-medium tracking-[0.2em] uppercase text-sm hover:bg-amber-300 transition-colors mt-8"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-20 flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 text-white/40"
        >
          <a href="mailto:hello@alexandrachen.com" className="hover:text-amber-400 transition-colors font-light">
            hello@alexandrachen.com
          </a>
          <span className="hidden md:block">•</span>
          <a href="tel:+12125551234" className="hover:text-amber-400 transition-colors font-light">
            +1 (212) 555-1234
          </a>
          <span className="hidden md:block">•</span>
          <span className="font-light">New York, NY</span>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-light tracking-[0.3em] text-white">
            A<span className="text-amber-400">.</span>C
          </div>
          
          <div className="flex items-center gap-8">
            {['Instagram', 'Behance', 'Dribbble', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-white/40 hover:text-amber-400 transition-colors tracking-wider"
              >
                {social}
              </a>
            ))}
          </div>
          
          <p className="text-white/30 text-sm font-light">
            © 2024 Alexandra Chen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <div className="bg-black min-h-screen overflow-x-hidden">
      <Navigation scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <WorkSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
