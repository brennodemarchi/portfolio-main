import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Info } from "lucide-react";
import talkNarrativas1 from "@/assets/talk-narrativas-1.jpg";
import talkNarrativas2 from "@/assets/talk-narrativas-2.jpg";
import talkNarrativas3 from "@/assets/talk-narrativas-3.jpg";
import talkNarrativas4 from "@/assets/talk-narrativas-4.jpg";
import talkEtnografia1 from "@/assets/talk-etnografia-1.jpg";
import talkEtnografia2 from "@/assets/talk-etnografia-2.jpg";
import talkEtnografia3 from "@/assets/talk-etnografia-3.jpg";
import talkEtnografia4 from "@/assets/talk-etnografia-4.jpg";

interface Talk {
  id: number;
  title: string;
  year: number;
  event: {
    institution: string;
    city: string;
    state: string;
    country: string;
  };
  description: string;
  externalLink?: string;
  gallery?: string[];
}

const talks: Talk[] = [
  {
    id: 1,
    title: "Antropologia Visual e Novas Tecnologias",
    year: 2024,
    event: {
      institution: "Universidade Federal de São Paulo",
      city: "São Paulo",
      state: "SP",
      country: "Brasil",
    },
    description: "Palestra sobre o impacto das tecnologias digitais na prática etnográfica contemporânea e suas implicações para a produção de conhecimento antropológico.",
    externalLink: "https://example.com",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: 2,
    title: "Narrativas Visuais em Contextos Urbanos",
    year: 2023,
    event: {
      institution: "Congresso Internacional de Antropologia",
      city: "Lisboa",
      state: "",
      country: "Portugal",
    },
    description: "Apresentação de pesquisa sobre metodologias visuais aplicadas ao estudo de territorialidades urbanas e suas dinâmicas culturais.",
    externalLink: "https://example.com",
    gallery: [talkNarrativas1, talkNarrativas2, talkNarrativas3, talkNarrativas4],
  },
  {
    id: 3,
    title: "Patrimônio Cultural e Memória Coletiva",
    year: 2023,
    event: {
      institution: "Instituto do Patrimônio Histórico e Artístico Nacional",
      city: "Rio de Janeiro",
      state: "RJ",
      country: "Brasil",
    },
    description: "Conferência sobre o papel da documentação visual na preservação e valorização do patrimônio cultural imaterial.",
    externalLink: "https://example.com",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: 4,
    title: "Etnografia Colaborativa e Participação Comunitária",
    year: 2022,
    event: {
      institution: "Seminário Latino-Americano de Antropologia Visual",
      city: "Buenos Aires",
      state: "",
      country: "Argentina",
    },
    description: "Mesa redonda sobre práticas colaborativas em pesquisa etnográfica e a construção compartilhada de conhecimento com comunidades.",
    externalLink: "https://example.com",
    gallery: [talkEtnografia1, talkEtnografia2, talkEtnografia3, talkEtnografia4],
  },
];

const TalksConferences = () => {
  const [selectedTalk, setSelectedTalk] = useState<Talk | null>(null);

  const formatEventLocation = (event: Talk["event"]) => {
    const parts = [event.institution, event.city];
    if (event.state) parts.push(event.state);
    parts.push(event.country);
    return parts.join(", ");
  };

  return (
    <section id="talks-conferences" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Palestras e Conferências
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Apresentações e participações em eventos acadêmicos
          </p>
        </div>

        {/* Lista de Palestras */}
        <div className="space-y-6">
          {talks.map((talk, index) => (
            <div
              key={talk.id}
              className="bg-card rounded-lg border p-6 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-semibold text-primary">
                      {talk.year}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold mb-2">
                    {talk.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    {formatEventLocation(talk.event)}
                  </p>
                  <p className="text-muted-foreground">
                    {talk.description}
                  </p>
                </div>
                <div className="md:flex-shrink-0">
                  <Button
                    variant="default"
                    onClick={() => setSelectedTalk(talk)}
                  >
                    <Info className="w-4 h-4" />
                    Ver detalhes
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Detalhes */}
        <Dialog open={selectedTalk !== null} onOpenChange={() => setSelectedTalk(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
            {selectedTalk && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-serif">
                    {selectedTalk.title}
                  </DialogTitle>
                  <div className="flex flex-col gap-1 mt-2">
                    <span className="text-sm text-muted-foreground">
                      {selectedTalk.year}
                    </span>
                    <span className="text-sm font-medium">
                      {formatEventLocation(selectedTalk.event)}
                    </span>
                  </div>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  <div>
                    <h4 className="font-semibold mb-2">Sobre a Apresentação</h4>
                    <p className="text-muted-foreground">{selectedTalk.description}</p>
                  </div>

                  {selectedTalk.externalLink && (
                    <div>
                      <Button
                        variant="default"
                        asChild
                        className="w-full"
                      >
                        <a
                          href={selectedTalk.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Acessar evento
                        </a>
                      </Button>
                    </div>
                  )}

                  {selectedTalk.gallery && selectedTalk.gallery.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-4">Galeria de Fotos</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedTalk.gallery.map((image, index) => (
                          <div
                            key={index}
                            className="aspect-video rounded-lg overflow-hidden"
                          >
                            <img
                              src={image}
                              alt={`${selectedTalk.title} - Foto ${index + 1}`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default TalksConferences;