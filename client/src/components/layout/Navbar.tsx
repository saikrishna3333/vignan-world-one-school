import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  { label: "Student Life", href: "/student-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`p-2 rounded-xl transition-all duration-500 ${isScrolled ? 'bg-primary text-white' : 'bg-white text-primary shadow-xl'}`}>
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className={`font-display font-black text-2xl leading-none tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-white'}`}>
                  VIGNAN
                </span>
                <span className={`text-[0.65rem] font-bold tracking-[0.3em] uppercase transition-colors duration-500 ${isScrolled ? 'text-secondary' : 'text-accent'}`}>
                  World One School
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-bold tracking-tight transition-all duration-300 hover:text-secondary relative group ${
                      isScrolled 
                        ? isActive ? "text-secondary" : "text-primary/70 hover:text-secondary"
                        : isActive ? "text-accent" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </Link>
                );
              })}
              <Link href="/admissions">
                <Button 
                  className={`rounded-full px-8 py-6 font-bold transition-all duration-500 hover:scale-105 shadow-lg ${
                    isScrolled 
                      ? "bg-primary text-white hover:bg-primary/90" 
                      : "bg-accent text-primary hover:bg-yellow-400 shadow-accent/20"
                  }`}
                >
                  Enroll Now
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={`lg:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-primary' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-8 h-8" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-primary/95 backdrop-blur-xl flex flex-col lg:hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-8 h-8 text-accent" />
                <span className="font-display text-xl font-bold text-white tracking-tighter">VIGNAN</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white hover:text-accent transition-colors rounded-full hover:bg-white/10"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-8 py-12 flex flex-col gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={`text-3xl font-bold tracking-tight ${
                      location === link.href ? "text-accent" : "text-white hover:text-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 flex flex-col gap-4"
              >
                <Link
                  href="/admissions"
                  className="text-center bg-accent text-primary py-5 rounded-2xl font-black text-xl shadow-2xl shadow-accent/20"
                >
                  Apply for Admission
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
