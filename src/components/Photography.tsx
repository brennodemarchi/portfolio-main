import { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Download, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

interface PhotoProject {
  id: number;
  title: string;
  year: number;
  category: string;
  coverImage: string;
  gridSize: "small" | "medium" | "large" | "wide" | "tall";
  description: string;
  details: string;
  images: string[];
  files?: {
    name: string;
    url: string;
  }[];
  externalLink?: string;
}

const projects: PhotoProject[] = [
  {
    id: 1,
    title: "Paisagens Urbanas",
    year: 2024,
    category: "Documentário",
    coverImage: "/placeholder.svg",
    gridSize: "large",
    description: "Série fotográfica sobre arquitetura urbana",
    details: "Projeto fotográfico que explora a relação entre a arquitetura moderna e o cotidiano urbano, capturando momentos únicos da vida na cidade.",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    files: [
      { name: "Portfolio.pdf", url: "#" },
      { name: "Projeto_Completo.zip", url: "#" }
    ],
    externalLink: "https://example.com/projeto1"
  },
  {
    id: 2,
    title: "Retratos",
    year: 2023,
    category: "Retrato",
    coverImage: "/placeholder.svg",
    gridSize: "medium",
    description: "Série de retratos conceituais",
    details: "Exploração da identidade através de retratos que capturam a essência e personalidade de cada indivíduo.",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  },
  {
    id: 3,
    title: "Natureza Selvagem",
    year: 2023,
    category: "Natureza",
    coverImage: "/placeholder.svg",
    gridSize: "wide",
    description: "Fotografia de vida selvagem",
    details: "Documentação da fauna e flora em seu habitat natural, preservando momentos raros da natureza.",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  },
  {
    id: 4,
    title: "Abstrações",
    year: 2024,
    category: "Arte",
    coverImage: "/placeholder.svg",
    gridSize: "small",
    description: "Fotografia abstrata e experimental",
    details: "Exploração de formas, cores e texturas através de técnicas experimentais de fotografia.",
    images: ["/placeholder.svg", "/placeholder.svg"]
  },
  {
    id: 5,
    title: "Cultura Local",
    year: 2022,
    category: "Documentário",
    coverImage: "/placeholder.svg",
    gridSize: "tall",
    description: "Documentário sobre tradições culturais",
    details: "Registro fotográfico de manifestações culturais e tradições locais, preservando a memória coletiva.",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  },
  {
    id: 6,
    title: "Arquitetura Moderna",
    year: 2024,
    category: "Arquitetura",
    coverImage: "/placeholder.svg",
    gridSize: "medium",
    description: "Fotografia de arquitetura contemporânea",
    details: "Estudo visual de edificações contemporâneas e suas características arquitetônicas únicas.",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"]
  }
];

const Photography = () => {
  const [selectedProject, setSelectedProject] = useState<PhotoProject | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  useEffect(() => {
    if (!api || !isPlaying) return;

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [api, isPlaying]);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  return (
    <>
      <section id="fotografias" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Fotografias</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Projetos fotográficos que exploram diferentes temáticas e técnicas visuais
          </p>

          <div className="relative">
            <Carousel
              setApi={setApi}
              className="w-full"
              opts={{
                align: "start",
                loop: true,
              }}
            >
              <CarouselContent>
                {projects.map((project) => (
                  <CarouselItem key={project.id} className="md:basis-1/2 lg:basis-1/3">
                    <div
                      className="group relative overflow-hidden rounded-lg cursor-pointer transition-transform hover:scale-[1.02] h-[400px]"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <Badge variant="secondary" className="mb-2">
                            {project.category}
                          </Badge>
                          <h3 className="text-xl font-bold text-white mb-1">
                            {project.title}
                          </h3>
                          <p className="text-sm text-white/80 mb-2">{project.year}</p>
                          <p className="text-sm text-white/90">{project.description}</p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>

            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={togglePlayPause}
                className="rounded-full"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </Button>
              <div className="flex gap-2">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => api?.scrollTo(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === current
                        ? "w-8 bg-primary"
                        : "w-2 bg-primary/30 hover:bg-primary/50"
                    }`}
                    aria-label={`Ir para projeto ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <DialogTitle className="text-3xl mb-2">
                      {selectedProject.title}
                    </DialogTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary">{selectedProject.category}</Badge>
                      <span className="text-muted-foreground">{selectedProject.year}</span>
                    </div>
                  </div>
                  {selectedProject.externalLink && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={selectedProject.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Ver Projeto
                      </a>
                    </Button>
                  )}
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Sobre o Projeto</h4>
                  <p className="text-muted-foreground">{selectedProject.details}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Galeria</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProject.images.map((image, index) => (
                      <div
                        key={index}
                        className="relative aspect-video overflow-hidden rounded-lg"
                      >
                        <img
                          src={image}
                          alt={`${selectedProject.title} - Foto ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {selectedProject.files && selectedProject.files.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-4">Arquivos do Projeto</h4>
                    <div className="space-y-2">
                      {selectedProject.files.map((file, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="w-full justify-start"
                          asChild
                        >
                          <a href={file.url} download>
                            <Download className="w-4 h-4 mr-2" />
                            {file.name}
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Photography;
