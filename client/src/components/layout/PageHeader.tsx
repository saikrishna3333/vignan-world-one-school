import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export function PageHeader({ title, subtitle, imageUrl }: PageHeaderProps) {
  return (
    <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-primary/70" />
      
      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
        >
          {title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      </div>
      
      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 48H1440V0C1440 0 1140 48 720 48C300 48 0 0 0 0V48Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </div>
  );
}
