import { Mail, MapPin, Linkedin, Instagram, Youtube, Github, GraduationCap, FileText, BookOpen } from "lucide-react";
import { SiOrcid, SiResearchgate, SiAcademia, SiSoundcloud, SiBehance } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Mensagem enviada com sucesso!");
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center animate-slide-up">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                Contato
              </h2>
              <p className="text-xl font-medium text-foreground mb-2">
                Que bom ver você por aqui!
              </p>
              <p className="text-xl font-medium text-foreground mb-6">
                Se quiser trilhar novos projetos comigo, é só me mandar uma mensagem!
              </p>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                A melhor forma para entrar em contato comigo é pelo e-mail, mas você pode acompanhar meu trabalho pelas redes sociais, ainda que eu não publique muito por lá.
              </p>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8 animate-slide-up">
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-6">
                  Informações
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <a
                        href="mailto:contato@exemplo.com"
                        className="text-foreground/70 hover:text-accent transition-colors"
                      >
                        contato@exemplo.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Localização</p>
                      <p className="text-foreground/70">São Paulo, Brasil</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Networks */}
              <div className="space-y-3">
                <a
                  href="https://instagram.com/exemplo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Instagram className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium mb-1 group-hover:text-accent transition-colors">Instagram</p>
                    <p className="text-sm text-foreground/70">@exemplo</p>
                  </div>
                </a>
              </div>

              <div>
                <h3 className="text-xl font-serif font-semibold mb-4">
                  Acadêmicas/Profissionais
                </h3>
                <div className="space-y-3">
                  <a
                    href="https://lattes.cnpq.br/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <GraduationCap className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">Lattes</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://orcid.org/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <SiOrcid className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">ORCID</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://researchgate.net/profile/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <SiResearchgate className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">Research Gate</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://academia.edu/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <SiAcademia className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">Academia.edu</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com/in/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Linkedin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">LinkedIn</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-serif font-semibold mb-4">
                  Criativas/Técnicas
                </h3>
                <div className="space-y-3">
                  <a
                    href="https://youtube.com/@exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Youtube className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">YouTube</p>
                      <p className="text-sm text-foreground/70">@exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Github className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">GitHub</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://soundcloud.com/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <SiSoundcloud className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">SoundCloud</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>

                  <a
                    href="https://behance.net/exemplo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <SiBehance className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1 group-hover:text-accent transition-colors">Behance</p>
                      <p className="text-sm text-foreground/70">exemplo</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nome
                  </label>
                  <Input
                    id="name"
                    placeholder="Seu nome"
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Sua mensagem..."
                    rows={5}
                    required
                    className="bg-background resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
