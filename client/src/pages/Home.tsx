import { motion, useScroll, useTransform } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { LeadDialog } from "@/components/LeadDialog";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Target, 
  Zap, 
  Users, 
  Cpu, 
  BarChart3, 
  Globe2, 
  MessageSquare, 
  Video,
  CheckCircle2,
  TrendingUp,
  Sparkles
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-10" />
          <img 
            src="/images/hero-bg.jpg" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[150px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.3, 0.2]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-[150px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[200px]" 
          />
        </motion.div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium tracking-wide backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4" />
              FUTURE-PROOF DIGITAL MARKETING
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8"
            >
              We Architect Brands That{" "}
              <motion.span 
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
              >
                AI Loves
              </motion.span>{" "}
              and Humans Trust.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Stop shouting into the void. We apply enterprise-grade strategy and human psychology to turn your digital presence into a high-performance growth engine.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <LeadDialog 
                defaultType="audit"
                title="Claim Your Growth Blueprint"
                trigger={
                  <Button 
                    size="lg" 
                    className="group h-14 px-8 text-lg bg-primary text-background hover:bg-primary/90 transition-all neon-glow font-bold rounded-xl"
                    data-testid="button-claim-blueprint"
                  >
                    Claim Your Growth Blueprint
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </Button>
                }
              />
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-lg border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white rounded-xl"
                data-testid="button-see-framework"
                onClick={() => document.getElementById('framework')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Our Framework
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2"
          >
            <motion.div 
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-2.5 bg-primary rounded-full" 
            />
          </motion.div>
        </motion.div>
      </section>

      {/* PAIN POINTS SECTION */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-transparent" />
        <img 
          src="/images/network-abstract.jpg" 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-5"
        />
        
        <div className="container relative z-10 mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <span className="text-primary font-mono tracking-widest text-sm uppercase mb-4 block">The Problem</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Is Your Digital Presence{" "}
              <span className="relative inline-block">
                <span className="text-destructive">"Glitching"</span>
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-destructive/50"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                />
              </span>?
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              In 2026, "just posting" is a waste of time. Algorithms are saturated, and AI is the new gatekeeper. We solve the three biggest hurdles:
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Target className="w-12 h-12" />,
                title: "The Ghost Town",
                desc: "High effort, low engagement. Great content that nobody ever sees because you're invisible to algorithms.",
                gradient: "from-primary/20 to-primary/5",
                iconBg: "bg-primary/20",
                iconColor: "text-primary"
              },
              {
                icon: <Cpu className="w-12 h-12" />,
                title: "The AI Blindspot",
                desc: "Not being 'cited' by ChatGPT, Gemini, or Perplexity. You're missing the AI revolution entirely.",
                gradient: "from-accent/20 to-accent/5",
                iconBg: "bg-accent/20",
                iconColor: "text-accent"
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: "The Trust Gap",
                desc: "Content that feels robotic and fails to convert. People see you, but they don't buy from you.",
                gradient: "from-secondary/20 to-secondary/5",
                iconBg: "bg-secondary/20",
                iconColor: "text-secondary"
              }
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                variants={staggerItem}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`group relative p-8 rounded-3xl bg-gradient-to-b ${card.gradient} border border-white/10 backdrop-blur-sm overflow-hidden`}
              >
                <motion.div
                  className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className={`relative mb-6 ${card.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center ${card.iconColor}`}>
                  {card.icon}
                </div>
                <h3 className="relative text-2xl font-bold font-display mb-4">
                  {card.title}
                </h3>
                <p className="relative text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FRAMEWORK SECTION */}
      <section id="framework" className="py-28 relative overflow-hidden">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] border border-primary/10 rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] border border-secondary/10 rounded-full"
        />
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInLeft}>
              <span className="text-primary font-mono tracking-widest text-sm uppercase">Our Secret Weapon</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold mt-4 mb-6">
                The <span className="text-gradient">R.A.C.E.</span> Framework
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Marketing is a System, Not a Guessing Game. We don't just "manage accounts." We build success using the RACE Framework—a four-stage lifecycle designed to move people from "Stranger" to "Brand Advocate."
              </p>
              
              <div className="space-y-4">
                {[
                  "AI-Search Optimization (GEO) & Discovery",
                  "Psychology-Led 'Micro-Moments'",
                  "Frictionless Lead Generation",
                  "Owned Community & Authority Building"
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeInRight} className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    step: "01",
                    title: "REACH",
                    result: "You become the 'Top Answer' everywhere.",
                    color: "border-l-primary bg-primary/5"
                  },
                  {
                    step: "02",
                    title: "ACT",
                    result: "Passive viewers become active participants.",
                    color: "border-l-secondary bg-secondary/5"
                  },
                  {
                    step: "03",
                    title: "CONVERT",
                    result: "Interest turns into measurable revenue.",
                    color: "border-l-accent bg-accent/5"
                  },
                  {
                    step: "04",
                    title: "ENGAGE",
                    result: "Customers turn into a lifelong 'Tribe.'",
                    color: "border-l-white bg-white/5"
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                    className={`relative p-6 rounded-2xl border-l-4 ${item.color} backdrop-blur-sm`}
                  >
                    <span className="font-mono text-xs text-muted-foreground">{item.step}</span>
                    <h3 className="text-xl font-bold font-display mt-1 mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.result}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">What We Do</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Modern Media Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We deploy enterprise-grade tactics scaled for ambitious brands ready to dominate.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: "Authority Positioning",
                platforms: "LinkedIn & X",
                desc: "We turn leaders into industry 'must-follows' through strategic, human-centric storytelling.",
                gradient: "from-primary/10 to-transparent"
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Short-Form Video",
                platforms: "Instagram & Facebook",
                desc: "Authentic, high-retention video production designed for the 8-second attention span.",
                gradient: "from-secondary/10 to-transparent"
              },
              {
                icon: <Globe2 className="w-8 h-8" />,
                title: "Generative Engine Optimization",
                platforms: "GEO - The New SEO",
                desc: "We ensure AI models recognize and recommend your brand as a trusted authority.",
                gradient: "from-accent/10 to-transparent"
              },
              {
                icon: <MessageSquare className="w-8 h-8" />,
                title: "Behavioral Copywriting",
                platforms: "All Platforms",
                desc: "We use psychological triggers like Social Proof and Loss Aversion to drive action.",
                gradient: "from-white/10 to-transparent"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={staggerItem}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`group flex gap-6 p-8 rounded-3xl bg-gradient-to-br ${service.gradient} border border-white/5 hover:border-white/10 transition-all`}
              >
                <div className="shrink-0">
                  <motion.div 
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 rounded-2xl bg-card border border-white/10 flex items-center justify-center shadow-lg text-foreground"
                  >
                    {service.icon}
                  </motion.div>
                </div>
                <div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{service.platforms}</span>
                  <h3 className="text-xl font-bold font-display mt-1 mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY ARCHITECTURE SECTION */}
      <section id="why" className="py-28 relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInLeft} className="relative">
              <div className="relative rounded-3xl overflow-hidden">
                <img 
                  src="/images/team-strategy.jpg" 
                  alt="Strategic team collaboration" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-white/10"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">300%+</div>
                      <div className="text-sm text-muted-foreground">Average ROI Increase</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInRight}>
              <span className="text-accent font-mono tracking-widest text-sm uppercase">The Difference</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
                Why "The Architecture Method"?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Enterprise Logic. Creative Pulse. Most agencies are either "too creative" to understand data, or "too technical" to understand people. We occupy the middle ground.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: <BarChart3 className="w-6 h-6" />,
                    title: "Scalable Systems",
                    desc: "We build marketing workflows that grow with your revenue, not break under pressure."
                  },
                  {
                    icon: <Users className="w-6 h-6" />,
                    title: "Data-Driven Empathy",
                    desc: "We use advanced analytics to find your audience, but human psychology to keep them."
                  },
                  {
                    icon: <Sparkles className="w-6 h-6" />,
                    title: "Future-Proof Tech",
                    desc: "Strategies built for the 2026 landscape of AI-driven search and social commerce."
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.5 }}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/30 rounded-full blur-[200px]"
          />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            {...scaleIn}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-primary/20 flex items-center justify-center"
            >
              <Zap className="w-10 h-10 text-primary" />
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              Ready to Upgrade Your{" "}
              <span className="text-gradient">Brand's Operating System</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              The digital world moves fast. Don't let a broken architecture hold your business back. Let's build a presence that is impossible to ignore.
            </p>
            
            <LeadDialog 
              defaultType="strategy"
              title="Book Your 15-Minute Strategy Audit"
              description="A clear roadmap. No fluff. Guaranteed."
              trigger={
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    size="lg" 
                    className="h-16 px-12 text-xl font-bold bg-white text-black hover:bg-white/90 transition-all shadow-2xl shadow-white/20 rounded-full"
                    data-testid="button-book-audit"
                  >
                    <Zap className="w-6 h-6 mr-3 text-primary" />
                    Book Your Strategy Audit
                  </Button>
                </motion.div>
              }
            />
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-sm text-muted-foreground"
            >
              Limited spots available. Serious inquiries only.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
