import { Link } from "wouter";
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white/80 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-xl">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl leading-none text-white tracking-wide">
                  VIGNAN
                </span>
                <span className="text-xs font-bold tracking-widest uppercase text-accent">
                  World One School
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Nurturing global citizens through holistic education, 
              innovative pedagogy, and world-class facilities to create leaders of tomorrow.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Academics', 'Admissions', 'Facilities', 'Careers'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-accent transition-colors hover:translate-x-1 inline-block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Programs</h4>
            <ul className="space-y-3">
              <li><Link href="/academics#early-years" className="hover:text-accent transition-colors">Early Years</Link></li>
              <li><Link href="/academics#primary" className="hover:text-accent transition-colors">Primary School</Link></li>
              <li><Link href="/academics#middle" className="hover:text-accent transition-colors">Middle School</Link></li>
              <li><Link href="/academics#high" className="hover:text-accent transition-colors">High School</Link></li>
              <li><Link href="/student-life" className="hover:text-accent transition-colors">Extracurriculars</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">123 Education Boulevard, Tech City, Global Hub, 10001</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">+1 (555) 123-4567<br/>+1 (555) 987-6543</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">admissions@vignanworldone.edu<br/>info@vignanworldone.edu</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>© {new Date().getFullYear()} Vignan World One School. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
