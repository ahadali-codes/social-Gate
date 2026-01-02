import { LucideIcon } from "lucide-react";

interface SocialLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  className?: string;
}

const SocialLink = ({ href, icon: Icon, label, className = "" }: SocialLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`social-link flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl text-foreground font-medium group ${className}`}
    >
      <div className="relative">
        <Icon className="w-5 h-5 transition-all duration-500 group-hover:text-copper group-hover:scale-110" />
        {/* Icon glow on hover */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            filter: 'blur(8px)',
            background: 'hsl(var(--copper) / 0.5)',
            borderRadius: '50%',
            transform: 'scale(1.5)',
          }}
        />
      </div>
      <span className="relative transition-colors duration-300 group-hover:text-cream">
        {label}
        {/* Underline effect on hover */}
        <span 
          className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-copper to-copper-light transition-all duration-500 group-hover:w-full"
        />
      </span>
    </a>
  );
};

export default SocialLink;