import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, BookOpen, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Facilities", href: "/facilities" },
  { label: "Student Life", href: "/student-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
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
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`p-2 rounded-xl transition-colors ${isScrolled ? 'bg-primary' : 'bg-primary/90 backdrop-blur-sm'}`}>
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div className="flex flex-col">
                <span className={`font-display font-bold text-xl leading-none tracking-wide ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
                  VIGNAN
                </span>
                <span className={`text-[0.65rem] font-bold tracking-widest uppercase ${isScrolled ? 'text-secondary' : 'text-accent drop-shadow-md'}`}>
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
                    className={`text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                      isScrolled 
                        ? isActive ? "text-secondary" : "text-primary hover:text-secondary"
                        : isActive ? "text-accent drop-shadow-md" : "text-white/90 hover:text-white drop-shadow-md"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="flex items-center gap-4 ml-4">
                <Link
                  href="/contact"
                  className={`text-sm font-semibold ${isScrolled ? 'text-primary hover:text-secondary' : 'text-white hover:text-accent drop-shadow-md'}`}
                >
                  Contact
                </Link>
                <Link
                  href="/admissions"
                  className="bg-accent text-primary font-bold px-5 py-2.5 rounded-full hover:bg-yellow-400 hover:shadow-lg hover:shadow-accent/30 transition-all active:scale-95 flex items-center gap-1 group"
                >
                  Apply Now
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={`lg:hidden p-2 rounded-md ${isScrolled ? 'text-primary' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-primary/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-between items-center p-5 border-b border-white/10">
              <span className="font-display text-xl font-bold text-white">Menu</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white hover:text-accent transition-colors rounded-full hover:bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className={`text-2xl font-display font-medium ${
                      location === link.href ? "text-accent" : "text-white"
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
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  href="/contact"
                  className="text-center text-white border border-white/20 py-4 rounded-xl font-semibold"
                >
                  Contact Us
                </Link>
                <Link
                  href="/admissions"
                  className="text-center bg-accent text-primary py-4 rounded-xl font-bold text-lg"
                >
                  Apply for Admissions
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
