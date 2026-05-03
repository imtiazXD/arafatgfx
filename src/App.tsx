import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform, useInView, useMotionValueEvent } from 'motion/react';
import {
  Menu, X, ArrowRight, Star, Hexagon, Triangle, Circle, Briefcase, Award,
  Users, CheckCircle2, MessageCircle, MapPin, Mail, Instagram, Twitter, Linkedin,
  ChevronLeft, ChevronRight
} from 'lucide-react';

import profilePic from './Arafat Hossen-1.jpg';
import aboutMePic from './aboutme.jpeg';
import logo1 from './01. Logo Design.jpg';
import logo2 from './02. Brand Identity.jpg';
import logo3 from './03. Social Media.jpg';
import noorUddin from './Noor Uddin Khan.jpg';
import aamirShahzad from './Aamir Shahzad.jpg';
import prioSarkar from './Prio Sarkar.png';
import danielCarter from './Daniel Carter.png';
import terriBradley from './Terri Bradley.webp';
import myLogo from './My Logo-01.png';

// --- DATA ---
const PORTFOLIO = [
  {
    id: 1,
    title: "Logo Design",
    category: "Logo Design",
    image: logo1
  },
  {
    id: 2,
    title: "Brand Identity",
    category: "Brand Identity",
    image: logo2
  },
  {
    id: 3,
    title: "Social Media",
    category: "Social Media",
    image: logo3
  }
];

const PROCESS = [
  { step: "01", title: "Research & Discovery", desc: "Understanding your brand, audience, and goals." },
  { step: "02", title: "Concept Development", desc: "Creating unique and strategic design directions." },
  { step: "03", title: "Design Execution", desc: "Bringing the best concept to life with precision." },
  { step: "04", title: "Revisions & Feedback", desc: "Refining based on your feedback." },
  { step: "05", title: "Final Delivery", desc: "Delivering all final files ready for use." }
];

const REVIEWS = [
  { 
    name: "Noor Uddin Khan", 
    role: "CEO, Bongoshoili", 
    text: "Arafat delivered a logo that perfectly represents our brand vision. The design feels unique, meaningful, and professionally crafted. His ability to understand our requirements and turn them into a strong visual identity was impressive. Highly recommended for brand identity work.", 
    avatar: noorUddin 
  },
  { 
    name: "Aamir Shahzad", 
    role: "Fiverr Seller", 
    text: "Working with Arafat was a great experience. He designed a clean and modern logo for my Fiverr gig that truly improved my overall presentation. His attention to detail and quick communication made the entire process smooth and efficient.", 
    avatar: aamirShahzad 
  },
  { 
    name: "Prio Sarkar", 
    role: "Employee, Mototrack GPS", 
    text: "Arafat did an excellent job with our brand design. He maintained a perfect balance between simplicity and professionalism. The final output was exactly what we needed for our business growth. Very reliable and skilled designer.", 
    avatar: prioSarkar 
  },
  { 
    name: "Daniel Carter", 
    role: "Startup Founder", 
    text: "Arafat has a strong sense of design and branding. He created a logo that not only looks great but also communicates our brand message clearly. The process was smooth, and he was very responsive throughout the project.", 
    avatar: danielCarter 
  },
  { 
    name: "Terri Bradley", 
    role: "Marketing Consultant", 
    text: "I really liked Arafat’s approach to design. He focuses on clarity and structure, which made a big difference in the final outcome. The branding feels premium and consistent across all platforms. Would definitely work with him again.", 
    avatar: terriBradley 
  }
];

const BENEFITS = [
  { icon: <Briefcase className="w-6 h-6 text-accent" />, title: "Brand-Driven Design", desc: "I focus on building strong brand identity systems, not just visuals." },
  { icon: <CheckCircle2 className="w-6 h-6 text-accent" />, title: "Clean & Premium Execution", desc: "Minimal, modern, and impactful design that elevates your brand presence." },
  { icon: <Users className="w-6 h-6 text-accent" />, title: "Client-Focused Process", desc: "Clear communication, smooth workflow, and results that match your vision." }
];

// --- COMPONENTS ---

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerContainer = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } 
    }
  };
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
};

const AnimatedCounter = ({ from = 0, to, duration = 3, suffix = "", className = "" }: { from?: number, to: number, duration?: number, suffix?: string, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(from);
  const springValue = useSpring(motionValue, { stiffness: 45, damping: 25 });
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (isInView) motionValue.set(to);
  }, [isInView, motionValue, to]);

  useMotionValueEvent(springValue, "change", (latest) => {
    setDisplay(Math.round(latest));
  });

  return <span ref={ref} className={className}>{display}{suffix}</span>;
};

const TextReveal = ({ text, className = "" }: { text: string, className?: string }) => {
  const words = text.split(" ");
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
  };
  const child = {
    hidden: { y: "120%" },
    show: { y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } }
  };
  
  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.4 }} 
      className={`${className} flex flex-wrap`}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] pb-[0.1em]">
          <motion.span variants={child} className="inline-block">{word}</motion.span>
        </span>
      ))}
    </motion.div>
  );
};

const ParallaxImage = ({ src, alt, className = "", imgClassName = "" }: { src: string, alt: string, className?: string, imgClassName?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ y, scale: 1.4 }} 
        className={`w-full h-full object-cover origin-center ${imgClassName}`} 
      />
    </div>
  );
};

const CustomCursor = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);

  // Perfectly smooth follow configuration
  const springConfig = { damping: 25, stiffness: 400, mass: 0.2 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;
      const isClickable = target.closest('a, button, [role="button"], .cursor-pointer, input, textarea');
      setIsHovering(!!isClickable);
    };
    
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [mouseX, mouseY]);

  return (
    <div className="custom-cursor hidden md:block pointer-events-none fixed inset-0 z-[9999]">
      {/* 1. Fast tiny dot for precision */}
      <motion.div
        className="absolute top-0 left-0 w-[6px] h-[6px] bg-accent rounded-full shadow-[0_0_8px_rgba(199,255,0,0.8)]"
        style={{ 
          x: mouseX, 
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      {/* 2. Smooth ring that expands on hover (Removed conflicting CSS transitions) */}
      <motion.div
        className="absolute top-0 left-0 rounded-full border border-accent/60 flex items-center justify-center pointer-events-none"
        style={{ 
          x: smoothX, 
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 56 : 36,
          height: isHovering ? 56 : 36,
          backgroundColor: isHovering ? "rgba(199, 255, 0, 0.1)" : "transparent",
          borderColor: isHovering ? "rgba(199, 255, 0, 0.8)" : "rgba(199, 255, 0, 0.4)",
        }}
        transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
      />
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-bg/95 backdrop-blur-md' : 'bg-bg'} border-b border-white/5`}>
      <div className="container mx-auto px-6 lg:px-[40px] flex justify-between items-center h-[60px] md:h-[70px]">
        <a href="#" className="flex items-center">
          <img src={myLogo} alt="Logo" className="h-[40px] md:h-[48px] scale-[1.5] md:scale-[2] origin-left transform w-auto object-contain" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-[32px] text-[13px] font-medium text-text-dim">
          <a href="#home" className="hover:text-text-main transition-colors">Home</a>
          <a href="#services" className="hover:text-text-main transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-text-main transition-colors">Portfolio</a>
          <a href="#process" className="hover:text-text-main transition-colors">Process</a>
          <a href="#about" className="hover:text-text-main transition-colors">About</a>
        </nav>

        <div className="hidden md:block">
          <a href="https://wa.me/88017814976699" target="_blank" rel="noreferrer" className="bg-accent text-black px-[18px] py-[8px] rounded-full text-[12px] font-bold uppercase transition-all transform hover:scale-105">
            Let's Chat
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-text-main" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface/95 backdrop-blur-lg py-6 flex flex-col items-center gap-6 border-b border-white/10 md:hidden"
          >
            <a href="#home" onClick={() => setIsOpen(false)} className="text-[14px] hover:text-accent font-medium">Home</a>
            <a href="#portfolio" onClick={() => setIsOpen(false)} className="text-[14px] hover:text-accent font-medium">Portfolio</a>
            <a href="#process" onClick={() => setIsOpen(false)} className="text-[14px] hover:text-accent font-medium">Process</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-[14px] hover:text-accent font-medium">About</a>
            <a href="https://wa.me/88017814976699" target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)} className="bg-accent text-black px-[18px] py-[8px] rounded-full font-bold uppercase mt-4">Let's Chat</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-[100svh] flex items-center pt-[80px] pb-[40px] lg:pt-[100px] lg:pb-[80px] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-[40px] grid lg:grid-cols-[1.2fr_1fr] xl:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 items-center">
        <FadeIn className="flex flex-col justify-center">
          <span className="text-[9px] md:text-[10px] font-bold uppercase text-accent tracking-[2px] block mb-[16px]">
            Brand Identity Designer
          </span>
          <h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-extrabold leading-[0.95] tracking-[-2px] uppercase mb-[24px] text-text-main whitespace-nowrap">
            DESIGN THAT SPEAKS.<br/>
            BRANDING THAT<br/>
            CONVERTS.
          </h1>
          <p className="text-[13px] md:text-[14px] text-text-dim leading-[1.6] max-w-[440px] mb-[40px] font-medium tracking-[0.2px]">
            I’m a Brand Identity Designer with 3+ years of experience helping businesses create impactful and memorable visual identities. My goal is simple - to design brands that not only look good but also connect, communicate, and convert.
          </p>
          
          <div className="flex flex-wrap gap-[24px] md:gap-[40px] mb-[48px]">
            <div className="stat-item">
              <h3 className="text-[20px] md:text-[24px] text-accent mb-[4px] font-black tracking-tight"><AnimatedCounter to={150} suffix="+" /></h3>
              <p className="text-[9px] font-bold uppercase tracking-[1px] text-[#A0A0A0]">Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3 className="text-[20px] md:text-[24px] text-accent mb-[4px] font-black tracking-tight"><AnimatedCounter to={3} suffix="+" /></h3>
              <p className="text-[9px] font-bold uppercase tracking-[1px] text-[#A0A0A0]">Years Exp.</p>
            </div>
            <div className="stat-item">
              <h3 className="text-[20px] md:text-[24px] text-accent mb-[4px] font-black tracking-tight"><AnimatedCounter to={99} suffix="%" /></h3>
              <p className="text-[9px] font-bold uppercase tracking-[1px] text-[#A0A0A0]">Satisfaction</p>
            </div>
            <div className="stat-item">
              <h3 className="text-[20px] md:text-[24px] text-accent mb-[4px] font-black tracking-tight"><AnimatedCounter to={50} suffix="+" /></h3>
              <p className="text-[9px] font-bold uppercase tracking-[1px] text-[#A0A0A0]">Worldwide Clients</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-[16px]">
            <a href="mailto:arafatmollahas@gmail.com" className="bg-accent text-black px-[24px] py-[12px] rounded-full text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.5px] hover:bg-accent/90 transition-colors">
              Start Your Project
            </a>
            <a href="https://wa.me/88017814976699" target="_blank" rel="noreferrer" className="bg-[#0f0f0f] text-white border border-white/10 px-[24px] py-[12px] rounded-full text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.5px] transition-all hover:border-white/30 hover:bg-[#1a1a1a]">
              Let’s Talk
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="relative flex justify-center mt-16 md:mt-24 lg:mt-0 lg:ml-auto w-full">
          <div className="relative w-full max-w-[340px] md:max-w-[420px] aspect-square mx-auto lg:mx-0 flex items-center justify-center">
            
            {/* Inner Circle / Image Wrapper */}
            <div className="w-[85%] h-[85%] rounded-full border border-white/10 relative overflow-hidden shadow-[0_0_80px_rgba(199,255,0,0.08)] bg-gradient-to-b from-[#1a1a1a] to-black z-10">
              <div className="absolute inset-0 bg-accent/5 mix-blend-overlay z-10 pointer-events-none"></div>
              <img 
                src={profilePic}
                alt="Profile / Hero"
                className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>

            {/* Floating Badges - Much clearer for Dark Mode */}
            <motion.div 
              initial={{ opacity: 0, x: -20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute top-[8%] left-[-5%] md:left-[-10%] bg-[#0a0a0a] border border-accent/40 shadow-[0_4_20px_rgba(0,0,0,0.5)] px-[20px] py-[10px] rounded-full z-30 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-[13px] font-bold text-white tracking-[0.5px]">Authority</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-[20%] left-[-10%] md:left-[-15%] bg-[#0a0a0a] border border-accent/40 shadow-[0_4_20px_rgba(0,0,0,0.5)] px-[20px] py-[10px] rounded-full z-30 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-[13px] font-bold text-white tracking-[0.5px]">Clarity</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute top-[35%] right-[-5%] md:right-[-10%] bg-[#0a0a0a] border border-accent/40 shadow-[0_4_20px_rgba(0,0,0,0.5)] px-[20px] py-[10px] rounded-full z-30 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-[13px] font-bold text-white tracking-[0.5px]">Strategy</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="absolute bottom-[2%] right-0 md:-right-[5%] bg-[#0a0a0a] border border-accent/40 shadow-[0_4_20px_rgba(0,0,0,0.5)] px-[20px] py-[10px] rounded-full z-30 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-[13px] font-bold text-white tracking-[0.5px]">Positioning</span>
            </motion.div>

            {/* Floating Animated Dot */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-[50%] left-[-15%] md:left-[-25%] w-[16px] h-[16px] bg-accent rounded-full z-20 shadow-[0_0_20px_rgba(199,255,0,0.6)] border-2 border-[#0a0a0a]"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Benefits = () => (
  <section id="services" className="py-20 bg-bg">
    <div className="container mx-auto px-6 lg:px-[40px]">
      <FadeIn>
        <div className="mb-10 text-center lg:text-left">
          <span className="text-[10px] uppercase text-accent tracking-[2px] block mb-[16px]">Benefits</span>
          <TextReveal text="WHY WORK WITH ME" className="text-3xl md:text-[48px] font-extrabold tracking-[-2px] uppercase mb-4" />
        </div>
      </FadeIn>
      <StaggerContainer className="grid md:grid-cols-3 gap-[20px]">
        {BENEFITS.map((item, i) => (
          <StaggerItem key={i}>
            <div className="bg-surface border border-white/5 rounded-[20px] p-[24px] hover:border-accent/30 transition-colors h-full flex flex-col group hover:-translate-y-2 duration-500">
              <div className="w-[50px] h-[50px] bg-[#1a1a1a] rounded-[12px] flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-[16px] font-bold mb-[12px] group-hover:text-accent transition-colors">{item.title}</h3>
              <p className="text-[14px] text-text-dim leading-[1.6] flex-grow">{item.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </section>
);

const Portfolio = () => (
  <section id="portfolio" className="py-20 lg:py-[100px] bg-bg">
    <div className="container mx-auto px-6 lg:px-[40px]">
      <FadeIn>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-[40px] gap-6">
          <div>
            <span className="text-[10px] uppercase text-accent tracking-[2px] block mb-[16px]">Selected Works</span>
            <TextReveal text="MY SHOWCASE" className="text-4xl md:text-[48px] font-extrabold tracking-[-2px] uppercase" />
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-[12px] font-bold uppercase text-text-main hover:text-accent transition-colors">
            View All Projects <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </FadeIn>

      <StaggerContainer className="grid lg:grid-cols-3 gap-[20px]">
        {PORTFOLIO.map((item, i) => (
          <StaggerItem key={item.id}>
            <div className="group cursor-pointer bg-surface border border-white/5 rounded-[20px] p-[20px] flex flex-col h-full hover:border-accent/30 transition-all text-center">
              <div className="overflow-hidden rounded-[12px] relative mb-[20px] bg-[#1a1a1a] w-full mx-auto flex items-center justify-center">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-20 duration-500 pointer-events-none"></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex flex-col items-center justify-end px-2 pb-2">
                <span className="text-[10px] uppercase text-accent tracking-[2px] block mb-[8px]">
                  {item.category}
                </span>
                <h3 className="text-[20px] font-bold group-hover:text-accent transition-colors tracking-tight mb-[16px]">{item.title}</h3>
                <div className="w-10 h-10 shrink-0 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                  <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-black transition-colors" />
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </section>
);

const Process = () => (
  <section id="process" className="py-20 lg:py-[100px] bg-bg relative">
    <div className="container mx-auto px-6 lg:px-[40px]">
      <FadeIn className="text-center mb-16 md:mb-24 flex flex-col items-center">
        <span className="text-[10px] uppercase bg-surface/50 border border-white/10 px-4 py-1.5 rounded-full text-text-main tracking-[2px] block mb-[16px] font-bold">Process</span>
        <TextReveal text="MY DESIGN PROCESS" className="text-3xl md:text-[48px] lg:text-[56px] font-extrabold tracking-[-2px] uppercase mb-6 max-w-3xl" />
        <p className="text-[14px] md:text-[15px] font-medium text-text-dim text-center">A simple, structured process to ensure quality and clarity in every project.</p>
      </FadeIn>

      <div className="relative max-w-4xl mx-auto mt-16 pb-12">
        {/* Central Line */}
        <div className="absolute left-[24px] md:left-1/2 top-4 bottom-4 w-[1px] bg-white/10 md:-translate-x-1/2"></div>
        
        {/* Steps */}
        <div className="flex flex-col gap-12 md:gap-0">
          {PROCESS.map((p, i) => {
            const isEven = i % 2 === 0;
            return (
              <FadeIn key={i} delay={0.15} className={`relative flex w-full items-center md:min-h-[220px] ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                {/* Dot */}
                <div className="absolute left-[24px] md:left-1/2 w-4 h-4 bg-accent border-[4px] border-[#0a0a0a] rounded-full md:-translate-x-1/2 shadow-[0_0_15px_rgba(199,255,0,0.4)] z-10"></div>
                
                {/* Card */}
                <div className={`w-full md:w-[45%] pl-[56px] md:pl-0 ${isEven ? 'md:pr-[40px]' : 'md:pl-[40px]'}`}>
                  <div className="bg-surface border border-white/5 rounded-[24px] p-[32px] md:p-[40px] hover:border-white/10 transition-colors shadow-2xl group hover:-translate-y-1 duration-500">
                    <h4 className="text-[18px] font-bold text-text-main mb-[20px]">Step {i + 1}</h4>
                    <h3 className="text-[18px] md:text-[20px] font-extrabold mb-[12px] text-text-main tracking-tight group-hover:text-accent transition-colors">{p.title}</h3>
                    <p className="text-[13px] md:text-[14px] text-text-dim leading-[1.7]">{p.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 lg:py-[120px] bg-bg relative overflow-hidden">
    <div className="container mx-auto px-6 lg:px-[40px] grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
      {/* Left Column - Image with rounded right */}
      <FadeIn delay={0.2} className="relative h-full flex justify-start items-center order-2 lg:order-1 mt-12 lg:mt-0">
        <div className="relative w-full max-w-[500px] aspect-[4/5] overflow-hidden rounded-r-[250px] rounded-l-[24px] lg:rounded-l-none lg:-translate-x-12 border-r-[4px] border-t-[4px] border-b-[4px] border-accent/10">
          <div className="absolute inset-0 bg-gradient-to-tl from-accent/20 to-transparent mix-blend-overlay z-10 pointer-events-none"></div>
          <img 
            src={aboutMePic} 
            alt="Arafat Hossen"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
          />
        </div>
      </FadeIn>

      {/* Right Column - Text Content */}
      <FadeIn className="max-w-2xl order-1 lg:order-2 lg:pl-10">
        <h2 className="text-4xl md:text-[56px] font-extrabold tracking-tight mb-[24px] text-text-main">
          Who <span className="text-accent">I Am</span>
        </h2>
        
        <p className="text-[14px] md:text-[15px] font-medium text-text-dim leading-[1.8] mb-[16px]">
          I’m Arafat Hossen, a Brand Identity Designer with over 3+ years of experience in creating meaningful and impactful brand visuals.
        </p>
        
        <p className="text-[14px] md:text-[15px] font-medium text-text-dim leading-[1.8] mb-[16px] relative">
          <span className="absolute w-2 h-2 bg-accent rounded-full -left-6 top-2 hidden md:block"></span>
          I specialize in logo and brand identity design, helping businesses build a strong and consistent visual presence. My focus is always on clarity, creativity, and delivering results that align with business goals.
        </p>

        <p className="text-[14px] md:text-[15px] font-medium text-text-dim leading-[1.8] mb-[32px]">
          I believe good design is not just about aesthetics it’s about communication, trust, and long-term brand value.
        </p>
        
        {/* Service Tags */}
        <div className="flex flex-wrap gap-[20px] md:gap-[24px] mb-[40px]">
          <div className="flex items-center gap-3">
            <div className="w-[6px] h-[6px] bg-accent rounded-full shadow-[0_0_8px_rgba(199,255,0,0.6)]"></div>
            <span className="font-bold text-[11px] md:text-[12px] uppercase tracking-[1px] text-white">Logo Design</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-[6px] h-[6px] bg-accent rounded-full shadow-[0_0_8px_rgba(199,255,0,0.6)]"></div>
            <span className="font-bold text-[11px] md:text-[12px] uppercase tracking-[1px] text-white">Brand Identity</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-[6px] h-[6px] bg-accent rounded-full shadow-[0_0_8px_rgba(199,255,0,0.6)]"></div>
            <span className="font-bold text-[11px] md:text-[12px] uppercase tracking-[1px] text-white">Social Media</span>
          </div>
        </div>
        
        {/* Stats Row */}
        <div className="flex flex-wrap md:flex-nowrap items-center md:gap-[32px] gap-[20px] mb-[40px] py-[24px] relative">
          <div className="text-center md:text-left flex-1 min-w-[120px]">
            <h4 className="text-[28px] font-extrabold text-text-main mb-1 tracking-tight">
              <AnimatedCounter to={150} suffix="+" />
            </h4>
            <p className="text-[11px] font-bold text-text-dim leading-tight">Projects Completed</p>
          </div>
          
          <div className="hidden md:block w-[1px] h-[40px] bg-white/15"></div>
          
          <div className="text-center md:text-left flex-1 min-w-[120px]">
            <h4 className="text-[28px] font-extrabold text-text-main mb-1 tracking-tight">
              <AnimatedCounter to={30} suffix="+" />
            </h4>
            <p className="text-[11px] font-bold text-text-dim leading-tight">Happy Clients & Growing</p>
          </div>

          <div className="hidden md:block w-[1px] h-[40px] bg-white/15"></div>
          
          <div className="text-center md:text-left flex-1 min-w-[120px]">
            <h4 className="text-[28px] font-extrabold text-text-main mb-1 tracking-tight">
              <AnimatedCounter to={10} suffix="+" />
            </h4>
            <p className="text-[11px] font-bold text-text-dim leading-tight">Niches Worked Across</p>
          </div>
        </div>

        {/* Footer Guarantee */}
        <div className="font-mono text-[12px] md:text-[14px] tracking-[0.2em] font-medium text-text-main leading-[1.8] uppercase">
          You're Informed At Every Stage.<br />
          No Surprises. No Chaos. Just Clarity.
        </div>
      </FadeIn>
    </div>
  </section>
);

const TrustedBy = () => {
  const items = Array(8).fill(["Acme Corp", "Vantage", "Nexus", "GlobalTech", "Aura", "Zenith"]).flat();
  return (
    <section className="py-[40px] bg-bg overflow-hidden flex justify-center container mx-auto px-6 lg:px-[40px]">
      <div className="w-full bg-surface/80 rounded-full py-[15px] px-[20px] md:px-[40px] flex items-center border border-white/5 relative">
        <span className="text-[10px] text-text-dim uppercase hidden md:block shrink-0 mr-8 tracking-[1px] font-bold">Trusted By:</span>
        <div className="marquee-container w-full relative overflow-hidden">
          <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-surface to-transparent z-10 hidden md:block"></div>
          <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-surface to-transparent z-10 hidden md:block"></div>
          <div className="animate-marquee flex gap-[40px] md:gap-[60px] items-center">
            {items.map((brand, i) => (
              <span key={i} className="font-bold text-[13px] md:text-[14px] tracking-[1px] text-text-dim whitespace-nowrap">
                {brand.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const cardWidth = scrollContainerRef.current.scrollWidth / REVIEWS.length;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    }
  };
  
  return (
    <section className="py-20 lg:py-[100px] bg-bg overflow-hidden">
      <div className="container mx-auto px-6 lg:px-[40px]">
        <FadeIn>
          <div className="mb-[40px] text-left">
            <TextReveal text="WHAT CLIENTS SAY" className="text-3xl md:text-[40px] lg:text-[48px] font-extrabold uppercase mb-4 text-text-main tracking-[-1px]" />
            <p className="text-[14px] md:text-[16px] text-text-dim font-medium">
              Structured visuals. Measurable impact.
            </p>
          </div>
        </FadeIn>

        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-[20px] overflow-x-auto snap-x snap-mandatory hide-scroll pb-[20px] pt-[10px]"
        >
          {REVIEWS.map((review, i) => (
            <FadeIn key={i} delay={i * 0.15} className="shrink-0 w-[90%] md:w-[400px] snap-start">
              <div className="bg-surface border border-accent/20 hover:border-accent p-[32px] rounded-[16px] h-full flex flex-col justify-between transition-colors shadow-lg">
                <p className="text-[15px] leading-[1.7] mb-[40px] text-text-main font-medium">
                  {review.text}
                </p>
                <div className="flex items-center gap-[16px]">
                  <img 
                    src={review.avatar} 
                    alt={review.name}
                    className="w-[48px] h-[48px] rounded-full object-cover shrink-0 border border-white/10"
                  />
                  <div>
                    <h4 className="font-semibold text-[14px] text-accent">{review.name}</h4>
                    <p className="text-[12px] text-text-dim mt-1">{review.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3} className="mt-[40px] flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-[13px] md:text-[14px] text-text-dim font-mono tracking-widest uppercase leading-loose">
              Strategic Design Builds Authority.<br />
              Authority Builds Opportunity.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div 
              onClick={() => scroll('left')}
              className="w-[44px] h-[44px] rounded-[10px] bg-accent flex items-center justify-center cursor-pointer hover:bg-accent/80 transition-colors shadow-md group"
            >
              <ChevronLeft className="w-6 h-6 text-black group-hover:scale-110 transition-transform" />
            </div>
            <div 
              onClick={() => scroll('right')}
              className="w-[44px] h-[44px] rounded-[10px] bg-accent flex items-center justify-center cursor-pointer hover:bg-accent/80 transition-colors shadow-md group"
            >
              <ChevronRight className="w-6 h-6 text-black group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              {REVIEWS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-3 h-3 bg-accent' : 'w-2 h-2 bg-surface border border-white/10'}`}
                ></div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const CTA = () => (
  <section id="contact" className="py-[100px] lg:py-[140px] bg-bg text-center">
    <div className="container mx-auto px-6">
      <FadeIn>
        <span className="text-[10px] uppercase text-accent tracking-[2px] block mb-[16px]">Get In Touch</span>
        <div className="flex justify-center">
          <TextReveal text="LET’S BUILD YOUR BRAND TOGETHER" className="text-4xl md:text-[60px] font-extrabold mb-[20px] tracking-[-2px] uppercase leading-[0.9] max-w-[800px] mx-auto flex flex-wrap justify-center" />
        </div>
        <p className="text-[14px] md:text-[16px] text-text-dim leading-[1.6] max-w-[500px] mx-auto mb-[40px] font-medium">
          Ready to take your brand to the next level?<br/>Let’s create something impactful and meaningful for your business.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="mailto:arafatmollahas@gmail.com" className="inline-block bg-accent text-black px-[32px] py-[16px] rounded-full font-bold uppercase text-[13px] hover:scale-105 transition-transform tracking-[1px] shadow-[0_10px_30px_rgba(199,255,0,0.15)]">
            Start Your Project
          </a>
          <a href="https://wa.me/88017814976699" target="_blank" rel="noreferrer" className="inline-block bg-[#1a1a1a] text-white border border-white/10 px-[32px] py-[16px] rounded-full font-bold uppercase text-[13px] hover:border-white/30 transition-all tracking-[1px]">
            Contact Me
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);

const Footer = () => (
  <footer className="px-6 lg:px-[40px] flex flex-col md:flex-row items-center justify-between bg-[#050505] border-t border-white/5 py-[40px] md:h-[120px]">
    <div className="text-center md:text-left mb-[32px] md:mb-0">
      <h2 className="text-[24px] mb-[8px] font-bold tracking-tight">Let’s Connect</h2>
      <div className="text-[13px] text-text-dim">Say hello at <span className="text-accent">arafatmollahas@gmail.com</span></div>
    </div>
    
    <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-[40px] text-[12px] text-text-dim font-medium tracking-[0.5px]">
      <div className="flex gap-4">
        <a href="https://www.behance.net/meearafat" target="_blank" rel="noreferrer" className="cursor-pointer hover:text-white transition-colors uppercase">Behance</a>
        <a href="https://www.fiverr.com/s/LdZGkX7" target="_blank" rel="noreferrer" className="cursor-pointer hover:text-white transition-colors uppercase">Fiverr</a>
        <a href="https://www.linkedin.com/in/arafat-hossen-/" target="_blank" rel="noreferrer" className="cursor-pointer hover:text-white transition-colors uppercase">LinkedIn</a>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-bold text-text-main uppercase tracking-[1px]">Bogura, Bangladesh</span>
        <span className="md:border-l border-white/15 md:pl-4 text-[10px]">&copy; Arafat Hossen - Personal Portfolio</span>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/88017814976699"
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-[30px] right-[30px] w-[50px] h-[50px] bg-accent rounded-full shadow-[0_10px_20px_rgba(199,255,0,0.2)] hover:scale-110 transition-transform z-50 flex items-center justify-center group"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="w-6 h-6 text-black fill-black" />
  </a>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  
  return (
    <div className="min-h-screen bg-bg text-text-main font-sans selection:bg-accent selection:text-black">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[99999] origin-left" 
        style={{ scaleX: scrollYProgress }} 
      />
      <CustomCursor />
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <Benefits />
        <Portfolio />
        <Process />
        <About />
        <TrustedBy />
        <Reviews />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
