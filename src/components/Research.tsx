import { useState } from "react";
import { FileText, BookOpen, Award, ExternalLink, Presentation } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type PublicationType = "Artigo" | "Capítulo de Livro" | "Apresentação" | "Livro" | "Resumo";

interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: PublicationType;
  link: string;
}

const publications: Publication[] = [
  {
    title: "Arte e Identidade em Contextos Urbanos Contemporâneos",
    authors: ["Brenno Brandalise Demarchi"],
    venue: "Revista de Antropologia Visual",
    year: 2024,
    type: "Artigo",
    link: "#",
  },
  {
    title: "Narrativas Visuais: Metodologias Etnográficas na Prática Artística",
    authors: ["Brenno Brandalise Demarchi", "Maria Silva", "João Santos"],
    venue: "Editora Universitária",
    year: 2023,
    type: "Capítulo de Livro",
    link: "#",
  },
  {
    title: "Patrimônio Cultural e Novas Mídias: Diálogos Possíveis",
    authors: ["Brenno Brandalise Demarchi", "Ana Costa", "Pedro Oliveira", "Carla Ferreira"],
    venue: "Congresso Internacional de Antropologia",
    year: 2023,
    type: "Apresentação",
    link: "#",
  },
];

const allPublicationTypes: PublicationType[] = ["Artigo", "Capítulo de Livro", "Apresentação", "Livro", "Resumo"];

const getPublicationIcon = (type: PublicationType) => {
  switch (type) {
    case "Artigo":
      return FileText;
    case "Capítulo de Livro":
      return BookOpen;
    case "Livro":
      return BookOpen;
    case "Apresentação":
      return Presentation;
    case "Resumo":
      return Award;
    default:
      return FileText;
  }
};

const Research = () => {
  const [selectedTypes, setSelectedTypes] = useState<PublicationType[]>([]);

  const toggleType = (type: PublicationType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Filtrar e ordenar publicações automaticamente por ano (mais recente primeiro)
  const filteredPublications = publications
    .filter((pub) =>
      selectedTypes.length === 0 ? true : selectedTypes.includes(pub.type)
    )
    .sort((a, b) => b.year - a.year);

  return (
    <section id="research" className="py-24 sm:py-32">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4">
              Publicações
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Contribuições acadêmicas na intersecção entre antropologia cultural,
              estudos visuais e práticas artísticas contemporâneas.
            </p>
          </div>

          {/* Filtros por tipo */}
          <div className="mb-8 animate-fade-in">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
              Filtrar por tipo:
            </h3>
            <div className="flex flex-wrap gap-2">
              {allPublicationTypes.map((type) => (
                <Badge
                  key={type}
                  variant={selectedTypes.includes(type) ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                  onClick={() => toggleType(type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {filteredPublications.map((pub, index) => {
              const IconComponent = getPublicationIcon(pub.type);
              return (
                <div
                  key={index}
                  className="group p-6 rounded-xl border border-border bg-card hover:shadow-md transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center hover:bg-accent/20 transition-colors"
                    >
                      <IconComponent className="w-5 h-5 text-accent" />
                    </a>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                          {pub.type}
                        </span>
                        <span className="text-sm text-muted-foreground">{pub.year}</span>
                      </div>
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <h3 className="text-xl font-serif font-semibold mb-2 group-hover:text-accent transition-colors">
                          {pub.title}
                        </h3>
                      </a>
                      <p className="text-sm text-foreground/60 mb-1">
                        {pub.authors.length > 3
                          ? `${pub.authors[0]} et al.`
                          : pub.authors.join(", ")}
                      </p>
                      <p className="text-foreground/70 mb-3">{pub.venue}</p>
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent/80 transition-colors"
                      >
                        Acessar publicação
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredPublications.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              Nenhuma publicação encontrada com os filtros selecionados.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Research;
