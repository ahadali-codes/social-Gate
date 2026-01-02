import { Github, Linkedin, Instagram, MessageCircle, Facebook, Briefcase } from "lucide-react";
import SocialLink from "./SocialLink";

// Custom TikTok icon since Lucide doesn't have one
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const socialLinks = [
  {
    href: "https://github.com/ahadali-codes",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/ahad-ali-codes",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://portfolio-mocha-beta-25.vercel.app/",
    icon: Briefcase,
    label: "Portfolio",
  },
  {
    href: "https://www.instagram.com/ahad53292?igsh=am0ydXVxZzNseDc=",
    icon: Instagram,
    label: "Instagram",
  },
  {
    href: "https://www.tiktok.com/@ahad.ali0906",
    icon: TikTokIcon as any,
    label: "TikTok",
  },
  {
    href: "https://wa.link/7i1m6m",
    icon: MessageCircle,
    label: "WhatsApp",
  },
  {
    href: "https://www.facebook.com/share/19vKHaRo9j/",
    icon: Facebook,
    label: "Facebook",
  },
];

const SocialLinks = () => {
  return (
    <div className="flex flex-col gap-3 w-full">
      {socialLinks.map((link, index) => (
        <div
          key={link.label}
          className={`animate-fade-up stagger-${index + 1}`}
        >
          <SocialLink
            href={link.href}
            icon={link.icon}
            label={link.label}
          />
        </div>
      ))}
    </div>
  );
};

export default SocialLinks;
