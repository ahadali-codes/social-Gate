import { Phone } from "lucide-react";

const CallButton = () => {
  return (
    <a
      href="tel:+923241099675"
      className="call-button flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl text-accent-foreground font-semibold transition-all duration-500 animate-fade-up stagger-8 group relative"
    >
      {/* Phone icon with rotation effect */}
      <div className="relative">
        <Phone className="w-5 h-5 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110" />
        {/* Icon glow */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
          style={{
            filter: 'blur(6px)',
            background: 'hsl(var(--cream) / 0.4)',
            borderRadius: '50%',
            transform: 'scale(2)',
          }}
        />
      </div>
      
      {/* Button text with underline animation */}
      <span className="relative">
        Call Now
        <span 
          className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-accent-foreground/60 transition-all duration-500 group-hover:w-full rounded-full"
        />
      </span>

      {/* Animated corner accents */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-accent-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-accent-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-accent-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-accent-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </a>
  );
};

export default CallButton;