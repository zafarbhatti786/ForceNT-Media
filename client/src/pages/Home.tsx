import { motion } from "framer-motion";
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
  Video 
} from "lucide-react";

// Animations
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] opacity-[0.03] bg-cover bg-center mix-blend-overlay" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium tracking-wide">
              FUTURE-PROOF DIGITAL MARKETING
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8">
              We Architect Brands That <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
                AI Loves
              </span>{" "}
              and <br />
              Humans Trust.
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop chasing algorithms. Start building an ecosystem. We turn "glitchy" marketing into a seamless growth engine using our proprietary R.A.C.E. framework.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <LeadDialog 
                defaultType="audit"
                title="Claim Your Growth Blueprint"
                trigger={
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary text-background hover:bg-primary/90 hover:scale-105 transition-all neon-glow font-bold rounded-xl">
                    Claim Your Growth Blueprint
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                }
              />
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 bg-transparent hover:bg-white/5 text-white rounded-xl">
                See Our Framework
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* PAIN POINTS SECTION */}
      <section className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Is Your Digital Presence <span className="text-destructive">'Glitching'</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Most brands fail because they treat marketing as isolated tasks, not a connected system. Which one are you?
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Target className="w-10 h-10 text-primary" />,
                title: "The Ghost Town",
                desc: "Great product, zero traffic. You're invisible to the people who need you most.",
                color: "group-hover:text-primary"
              },
              {
                icon: <Cpu className="w-10 h-10 text-accent" />,
                title: "The AI Blindspot",
                desc: "Algorithms ignore you because your content lacks structure and authority signals.",
                color: "group-hover:text-accent"
              },
              {
                icon: <Users className="w-10 h-10 text-secondary" />,
                title: "The Trust Gap",
                desc: "People see your ads but don't buy because your brand story feels disconnected.",
                color: "group-hover:text-secondary"
              }
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="mb-6 bg-white/5 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  {card.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-4 font-display transition-colors ${card.color}`}>
                  {card.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FRAMEWORK SECTION */}
      <section id="framework" className="py-24 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="mb-16">
            <span className="text-primary font-mono tracking-widest text-sm uppercase">Our Secret Weapon</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mt-2 mb-6">
              The <span className="text-gradient">R.A.C.E.</span> Framework
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              We don't guess. We engineer growth through four distinct phases designed to compound your results over time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "REACH",
                desc: "Expand visibility through GEO-targeted SEO and viral content engineering.",
                color: "border-primary/50"
              },
              {
                step: "02",
                title: "ACT",
                desc: "Turn passive scrollers into active leads with behavioral psychology.",
                color: "border-secondary/50"
              },
              {
                step: "03",
                title: "CONVERT",
                desc: "Transform leads into buyers with high-trust nurturing sequences.",
                color: "border-accent/50"
              },
              {
                step: "04",
                title: "ENGAGE",
                desc: "Turn buyers into loyal brand evangelists who sell for you.",
                color: "border-white/50"
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`relative p-8 rounded-3xl bg-card border-t-4 ${item.color} shadow-lg hover:bg-card/80 transition-all`}
              >
                <div className="absolute top-6 right-6 font-mono text-4xl font-bold text-white/5">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold font-display mb-4 mt-8">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-black/40">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Tools of the Trade
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We deploy enterprise-grade tactics scaled for your growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: <Target className="w-8 h-8 text-primary" />,
                title: "Authority Positioning",
                desc: "Establish your brand as the undisputed leader in your niche through strategic thought leadership content."
              },
              {
                icon: <Video className="w-8 h-8 text-secondary" />,
                title: "Short-Form Video Production",
                desc: "Capture attention in seconds with high-retention reels and TikToks that algorithmically explode."
              },
              {
                icon: <Globe2 className="w-8 h-8 text-accent" />,
                title: "GEO Optimization (Local SEO)",
                desc: "Dominate your local market. Be the first choice when customers search near you."
              },
              {
                icon: <MessageSquare className="w-8 h-8 text-white" />,
                title: "Behavioral Copywriting",
                desc: "Words that sell. We use psychological triggers to motivate action without feeling 'salesy'."
              }
            ].map((service, idx) => (
              <div key={idx} className="flex gap-6 p-6 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="shrink-0 mt-1">
                  <div className="w-14 h-14 rounded-xl bg-background border border-white/10 flex items-center justify-center shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              Ready to Upgrade Your <br/>
              Brand's Operating System?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Your competition is still playing checkers. Let's start playing 4D chess. Book your strategy audit and let's map out your dominance.
            </p>
            
            <LeadDialog 
              defaultType="strategy"
              title="Book Your 15-Minute Strategy Audit"
              description="No fluff. Just a direct roadmap to scaling your digital presence."
              trigger={
                <Button size="lg" className="h-16 px-10 text-xl font-bold bg-white text-black hover:bg-white/90 hover:scale-105 transition-all shadow-2xl shadow-white/20 rounded-full">
                  <Zap className="w-6 h-6 mr-2 text-primary" />
                  Book Your Strategy Audit
                </Button>
              }
            />
            
            <p className="mt-6 text-sm text-muted-foreground opacity-60">
              Limited spots available for this month.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
