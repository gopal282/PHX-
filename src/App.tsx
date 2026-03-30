import { motion, useScroll, useTransform } from "motion/react";
import { 
  Globe, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  MapPin, 
  ArrowRight, 
  Mail, 
  Phone, 
  Instagram, 
  Linkedin, 
  Twitter,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-4 glass" : "py-8 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <span className="text-prestige-black font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-serif font-bold tracking-widest text-white">PHX CONSULTING</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-10">
          {["Services", "Global Reach", "About", "Pricing"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium hover:text-gold transition-colors uppercase tracking-widest"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gold text-prestige-black font-bold rounded-full text-sm uppercase tracking-tighter"
          >
            Contact Us
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-prestige-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-gold uppercase tracking-[0.4em] text-sm font-bold mb-6 block">Global Business Expansion</span>
          <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-8">
            Elevate Your <span className="italic text-gradient">Legacy</span> <br />
            Across Borders.
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Strategic consulting for visionary entrepreneurs expanding into the USA, Australia, and UAE. 
            Your gateway to global market dominance.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="px-10 py-4 bg-gold text-prestige-black font-bold rounded-full text-lg hover:bg-white transition-all duration-300 shadow-xl shadow-gold/20">
              Start Your Expansion
            </button>
            <button className="flex items-center gap-2 text-white hover:text-gold transition-colors font-medium group">
              View Our Portfolio <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest opacity-50">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className="p-8 glass rounded-3xl group hover:border-gold/50 transition-all duration-500"
  >
    <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-500">
      <Icon className="w-8 h-8 text-gold group-hover:text-prestige-black transition-colors duration-500" />
    </div>
    <h3 className="text-2xl font-serif mb-4">{title}</h3>
    <p className="text-white/60 leading-relaxed mb-6">{description}</p>
    <button className="text-gold font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
      Learn More <ArrowRight className="w-4 h-4" />
    </button>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Market Entry Strategy",
      description: "Comprehensive analysis and tailored roadmaps for entering the USA, Australian, and UAE markets with precision."
    },
    {
      icon: ShieldCheck,
      title: "Legal & Compliance",
      description: "Navigating complex international regulations, ensuring your business is fully compliant and protected globally."
    },
    {
      icon: TrendingUp,
      title: "Growth Acceleration",
      description: "Scaling your operations through strategic partnerships, digital transformation, and local market expertise."
    },
    {
      icon: Users,
      title: "Talent Acquisition",
      description: "Building world-class teams in your new territories with our extensive global network of professionals."
    }
  ];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block"
        >
          Our Expertise
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif"
        >
          Tailored Solutions for <span className="italic">Global Success</span>
        </motion.h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, i) => (
          <ServiceCard key={i} {...service} index={i} />
        ))}
      </div>
    </section>
  );
};

const GlobalReach = () => {
  const regions = [
    {
      name: "USA",
      desc: "The world's largest economy, offering unparalleled opportunities for innovation and scale.",
      image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=2070"
    },
    {
      name: "Australia",
      desc: "A stable, high-growth market serving as a strategic gateway to the Asia-Pacific region.",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=2070"
    },
    {
      name: "UAE",
      desc: "A global hub for trade and finance, bridging East and West with visionary infrastructure.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=2070"
    }
  ];

  return (
    <section id="global-reach" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Strategic Hubs</span>
            <h2 className="text-4xl md:text-5xl font-serif">Global Presence, <span className="italic">Local Expertise</span></h2>
          </div>
          <p className="text-white/60 max-w-md font-light">
            We maintain physical presence and deep networks in the three most strategic regions for modern entrepreneurs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {regions.map((region, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group overflow-hidden rounded-[2rem] aspect-[4/5]"
            >
              <img 
                src={region.image} 
                alt={region.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-10">
                <h3 className="text-4xl font-serif mb-4">{region.name}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {region.desc}
                </p>
                <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest">
                  Explore Region <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter Expansion",
      price: "$4,999",
      desc: "Perfect for solo entrepreneurs testing new markets.",
      features: ["Market Research Report", "Legal Entity Setup", "Initial Compliance Audit", "Local Bank Account Assistance"]
    },
    {
      name: "Global Growth",
      price: "$12,499",
      desc: "Comprehensive support for established businesses.",
      features: ["Full Market Entry Strategy", "Talent Recruitment (up to 3)", "Ongoing Compliance Support", "Strategic Partner Networking", "Tax Optimization Planning"],
      popular: true
    },
    {
      name: "Enterprise Elite",
      price: "Custom",
      desc: "Bespoke solutions for large-scale global operations.",
      features: ["Dedicated Account Manager", "Unlimited Talent Search", "M&A Advisory", "Government Relations", "Custom Infrastructure Setup"]
    }
  ];

  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Investment</span>
        <h2 className="text-4xl md:text-5xl font-serif">Transparent <span className="italic">Inclusive Pricing</span></h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-10 rounded-[2.5rem] flex flex-col ${plan.popular ? "bg-gold text-prestige-black scale-105 shadow-2xl shadow-gold/20" : "glass"}`}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-serif mb-2">{plan.name}</h3>
              <p className={`text-sm ${plan.popular ? "text-black/60" : "text-white/60"}`}>{plan.desc}</p>
            </div>
            <div className="mb-10">
              <span className="text-5xl font-serif font-bold">{plan.price}</span>
              {plan.price !== "Custom" && <span className="text-sm opacity-60"> / project</span>}
            </div>
            <div className="space-y-4 mb-12 flex-grow">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-3">
                  <CheckCircle2 className={`w-5 h-5 ${plan.popular ? "text-black" : "text-gold"}`} />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
            <button className={`w-full py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all ${plan.popular ? "bg-black text-white hover:bg-white hover:text-black" : "bg-gold text-prestige-black hover:bg-white"}`}>
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black py-20 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
            <span className="text-prestige-black font-bold text-sm">P</span>
          </div>
          <span className="text-lg font-serif font-bold tracking-widest">PHX CONSULTING</span>
        </div>
        <p className="text-white/40 max-w-sm font-light leading-relaxed mb-8">
          Empowering the next generation of global entrepreneurs with strategic insight and local expertise in the world's most dynamic markets.
        </p>
        <div className="flex gap-6">
          {[Linkedin, Twitter, Instagram].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold hover:text-prestige-black transition-all">
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="font-serif text-xl mb-8">Quick Links</h4>
        <ul className="space-y-4 text-white/40 text-sm">
          {["Services", "Global Reach", "About Us", "Pricing", "Contact"].map(item => (
            <li key={item}><a href="#" className="hover:text-gold transition-colors">{item}</a></li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-serif text-xl mb-8">Contact</h4>
        <ul className="space-y-4 text-white/40 text-sm">
          <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-gold" /> contact@phxconsulting.com</li>
          <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold" /> +1 (555) 000-0000</li>
          <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-gold" /> New York • Sydney • Dubai</li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-white/20">
      <p>© 2026 PHX Consulting Private Limited. All rights reserved.</p>
      <div className="flex gap-10">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <GlobalReach />
        
        {/* About Section */}
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl" />
            <div className="relative z-10 rounded-[3rem] overflow-hidden oval-mask aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1974" 
                alt="Our Team" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl max-w-[200px]">
              <span className="text-4xl font-serif text-gold block mb-2">15+</span>
              <span className="text-xs uppercase tracking-widest opacity-60">Years of Excellence in Global Consulting</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">About Us</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              We Bridge the Gap Between <span className="italic">Ambition</span> and <span className="italic text-gradient">Global Reality</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-8 font-light">
              Founded on the principles of integrity and visionary thinking, Phx Consulting has helped over 500 entrepreneurs transform their local success into global legacies. 
              Our team of international experts provides the bridge you need to navigate the complexities of the USA, Australian, and UAE markets.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-gold font-serif text-2xl mb-2">500+</h4>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Clients Expanded</p>
              </div>
              <div>
                <h4 className="text-gold font-serif text-2xl mb-2">3</h4>
                <p className="text-[10px] uppercase tracking-widest opacity-50">Global Hubs</p>
              </div>
            </div>
            <button className="px-8 py-3 border border-gold text-gold rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-prestige-black transition-all">
              Our Story
            </button>
          </motion.div>
        </section>

        <Pricing />

        {/* CTA Section */}
        <section className="py-24 px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto glass rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif mb-8 max-w-3xl mx-auto">Ready to Become a <span className="italic text-gradient">Global Entrepreneur?</span></h2>
              <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light">
                Schedule a private consultation with our expansion experts today and take the first step towards your international legacy.
              </p>
              <div className="flex flex-col md:flex-row gap-6 justify-center">
                <button className="px-12 py-5 bg-gold text-prestige-black font-bold rounded-full text-lg hover:bg-white transition-all shadow-2xl shadow-gold/20">
                  Book Consultation
                </button>
                <button className="px-12 py-5 glass text-white font-bold rounded-full text-lg hover:bg-white/10 transition-all">
                  Download Guide
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
