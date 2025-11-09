import { Linkedin, Youtube, Github, GraduationCap } from "lucide-react";
import { SiOrcid, SiResearchgate, SiAcademia, SiBehance, SiSoundcloud } from "react-icons/si";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 2025;
  const yearDisplay = currentYear > startYear ? `${startYear}-${currentYear}` : `${startYear}`;

  const navLinks = [
    { label: "Portfólio", href: "#portfolio" },
    { label: "Sobre", href: "#about" },
    { label: "Currículo", href: "#curriculo" },
    { label: "Contato", href: "#contact" },
  ];

  const socialLinks = [
    { icon: GraduationCap, href: "https://lattes.cnpq.br/exemplo", label: "Lattes" },
    { icon: SiOrcid, href: "https://orcid.org/exemplo", label: "ORCID" },
    { icon: SiResearchgate, href: "https://researchgate.net/profile/exemplo", label: "Research Gate" },
    { icon: SiAcademia, href: "https://academia.edu/exemplo", label: "Academia.edu" },
    { icon: SiBehance, href: "https://behance.net/exemplo", label: "Behance" },
    { icon: Linkedin, href: "https://linkedin.com/in/exemplo", label: "LinkedIn" },
    { icon: Youtube, href: "https://youtube.com/@exemplo", label: "YouTube" },
    { icon: SiSoundcloud, href: "https://soundcloud.com/exemplo", label: "SoundCloud" },
    { icon: Github, href: "https://github.com/exemplo", label: "GitHub" },
  ];

  return (
    <footer className="py-16 border-t border-border">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Left Column - Logo & Navigation */}
            <div>
              <div className="mb-6">
                <h3 className="text-5xl font-serif font-bold text-accent">B</h3>
              </div>
              <nav className="space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Right Column - Social Media */}
            <div>
              <p className="text-foreground/90 font-medium mb-6">Me siga nas redes:</p>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center hover:bg-accent/20 transition-colors group"
                      aria-label={social.label}
                    >
                      <IconComponent className="w-5 h-5 text-accent" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border text-center">
            <p className="text-sm text-foreground/60">
              Design e código por{" "}
              <a
                href="/"
                className="hover:text-accent transition-colors"
              >
                Brenno B. Demarchi
              </a>
              {" "}© {yearDisplay}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
