import profileImage from "@/assets/profile.png";

const ProfileCard = () => {
  return (
    <div className="flex flex-col items-center text-center animate-scale-in">
      {/* Profile Image with Holographic Ring */}
      <div className="profile-image-ring mb-8">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-card border-2 border-charcoal-light relative">
          <img
            src={profileImage}
            alt="Ahad Ali - Frontend Developer"
            loading="lazy"
            className="w-full h-full object-cover object-top transition-all duration-500 hover:scale-105"
          />
          {/* Inner glow overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500"
            style={{
              background: 'radial-gradient(circle at center, transparent 30%, hsl(var(--copper) / 0.2) 100%)',
            }}
          />
        </div>
      </div>

      {/* Name with enhanced gradient text */}
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-gradient mb-4 tracking-wide">
        Ahad Ali
      </h1>

      {/* Title/Skills with staggered animation */}
      <p className="text-cream-muted text-sm md:text-base max-w-xs leading-relaxed animate-fade-up stagger-1">
        <span className="inline-block">Frontend Web Developer</span>
        <span className="text-copper mx-2 animate-glow-pulse">•</span>
        <span className="inline-block">WordPress Developer</span>
        <span className="text-copper mx-2 animate-glow-pulse" style={{ animationDelay: '0.5s' }}>•</span>
        <span className="inline-block">SEO Expert</span>
      </p>

      {/* Decorative Divider with animated glow */}
      <div className="relative mt-7 w-32 h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-copper/40 to-transparent" />
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-copper to-transparent opacity-60"
          style={{ animation: 'shimmer 3s ease-in-out infinite' }}
        />
        {/* End dots */}
        <div 
          className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-copper/50"
          style={{ boxShadow: '0 0 8px hsl(var(--copper) / 0.6)' }}
        />
        <div 
          className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-copper/50"
          style={{ boxShadow: '0 0 8px hsl(var(--copper) / 0.6)' }}
        />
      </div>
    </div>
  );
};

export default ProfileCard;