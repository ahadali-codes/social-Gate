import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      // Reduced from 35 to 12 particles for better performance
      for (let i = 0; i < 12; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 6 + 2,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 10,
          opacity: Math.random() * 0.2 + 0.05,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Simplified gradient background */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 20%, hsl(var(--copper) / 0.06) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 80%, hsl(var(--rose) / 0.04) 0%, transparent 50%)
          `,
        }}
      />

      {/* Simplified floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-copper/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Single simplified gradient orb */}
      <div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, hsl(var(--copper) / 0.08) 0%, transparent 60%)',
          left: '-15%',
          top: '0%',
          filter: 'blur(40px)',
          animation: 'pulse 8s ease-in-out infinite',
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, hsl(var(--rose) / 0.06) 0%, transparent 60%)',
          right: '-10%',
          bottom: '5%',
          filter: 'blur(50px)',
          animation: 'pulse 10s ease-in-out infinite',
          animationDelay: '4s',
        }}
      />
    </div>
  );
};

export default FloatingParticles;