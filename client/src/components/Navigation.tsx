import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LeadDialog } from "./LeadDialog";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "The Framework", to: "framework" },
    { name: "Services", to: "services" },
    { name: "Why Architecture?", to: "why" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="font-display font-bold text-xl text-white">F</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            ForceNT <span className="text-primary">Media</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.button
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => scrollToSection(link.to)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              data-testid={`nav-link-${link.to}`}
            >
              {link.name}
            </motion.button>
          ))}
          <LeadDialog 
            trigger={
              <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-sm neon-glow">
                Get a Free Audit
              </Button>
            }
          />
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.to)}
                    className="text-xl font-display font-medium text-foreground hover:text-primary transition-colors cursor-pointer text-left"
                    data-testid={`mobile-nav-link-${link.to}`}
                  >
                    {link.name}
                  </button>
                ))}
                <LeadDialog 
                  trigger={
                    <Button className="w-full bg-primary hover:bg-primary/90 text-background font-bold">
                      Get a Free Audit
                    </Button>
                  }
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
