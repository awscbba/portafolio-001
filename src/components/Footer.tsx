import { Code2, Heart, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './SocialIcons';

const Footer = () => {
  const year = new Date().getFullYear();

  const links = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sobre mí', href: '#about' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Contacto', href: '#contact' },
  ];

  const socials = [
    { icon: <GitHubIcon size={16} />, href: 'https://github.com', label: 'GitHub' },
    { icon: <LinkedInIcon size={16} />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <TwitterIcon size={16} />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <Mail size={16} />, href: 'mailto:hola@portafolio.dev', label: 'Email' },
  ];

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">
              port<span className="text-violet-400">.</span>dev
            </span>
          </div>

          {/* Nav links */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm flex items-center justify-center gap-1.5 flex-wrap">
            © {year} Alex Walsen. Hecho con
            <Heart size={12} className="text-red-400 fill-red-400" />
            usando React & TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
