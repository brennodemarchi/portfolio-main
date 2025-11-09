import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { ExternalLink, Clock, MapPin, Calendar, Film as FilmIcon, Users, Wrench, Newspaper, ChevronLeft, ChevronRight } from "lucide-react";

import memorias1 from "@/assets/audiovisual-memorias-1.jpg";
import memorias2 from "@/assets/audiovisual-memorias-2.jpg";
import memorias3 from "@/assets/audiovisual-memorias-3.jpg";
import memorias4 from "@/assets/audiovisual-memorias-4.jpg";
import entre1 from "@/assets/audiovisual-entre-1.jpg";
import entre2 from "@/assets/audiovisual-entre-2.jpg";
import entre3 from "@/assets/audiovisual-entre-3.jpg";
import entre4 from "@/assets/audiovisual-entre-4.jpg";
import antropologia1 from "@/assets/audiovisual-antropologia-1.jpg";
import antropologia2 from "@/assets/audiovisual-antropologia-2.jpg";
import antropologia3 from "@/assets/audiovisual-antropologia-3.jpg";
import antropologia4 from "@/assets/audiovisual-antropologia-4.jpg";
import patrimonio1 from "@/assets/audiovisual-patrimonio-1.jpg";
import patrimonio2 from "@/assets/audiovisual-patrimonio-2.jpg";
import patrimonio3 from "@/assets/audiovisual-patrimonio-3.jpg";
import patrimonio4 from "@/assets/audiovisual-patrimonio-4.jpg";

type FilmTag = "documentário" | "ficção" | "videoaula" | "institucional";

interface TechnicalSheet {
  corFilmada: "colorida" | "preto e branco";
  origem: string;
  anoProducao: number;
  genero: string;
  duracao: number;
  classificacao: "livre" | "+12" | "+14" | "+16" | "+18";
  distribuicao: string;
}

interface TeamMember {
  nome: string;
  funcao: string;
}

interface Tool {
  categoria: string;
  ferramenta: string;
}

interface Film {
  id: number;
  title: string;
  year: number;
  roles: string[];
  tags: FilmTag[];
  coverImage: string;
  sinopse: string;
  contexto: string;
  description: string;
  gallery: string[];
  equipe: TeamMember[];
  fichaTecnica: TechnicalSheet;
  linkAcesso?: string;
  ferramentasTecnologias: Tool[];
  naMidia: string[];
}

const films: Film[] = [
  {
    id: 1,
    title: "Memórias da Terra",
    year: 2024,
    roles: ["Direção", "Roteiro"],
    tags: ["documentário"],
    coverImage: "/placeholder.svg",
    sinopse: "Uma jornada visual pelas tradições ancestrais das comunidades rurais brasileiras.",
    contexto: "Produzido durante a pandemia de COVID-19, este documentário surge da necessidade de registrar memórias e práticas culturais em risco de desaparecimento.",
    description: "Um documentário sobre as tradições culturais das comunidades rurais brasileiras.",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", memorias1, memorias2, memorias3, memorias4],
    equipe: [
      { nome: "João Silva", funcao: "Direção de Fotografia" },
      { nome: "Maria Santos", funcao: "Produção Executiva" },
      { nome: "Pedro Oliveira", funcao: "Montagem" },
      { nome: "Ana Paula Costa", funcao: "Direção de Arte" },
      { nome: "Carlos Eduardo Lima", funcao: "Som Direto" },
      { nome: "Beatriz Ferreira", funcao: "Assistente de Câmera" },
      { nome: "Rafael Mendes", funcao: "Colorização" },
    ],
    fichaTecnica: {
      corFilmada: "colorida",
      origem: "São Paulo/Brasil",
      anoProducao: 2024,
      genero: "Documentário",
      duracao: 78,
      classificacao: "livre",
      distribuicao: "Produtora Cultural XYZ",
    },
    linkAcesso: "https://example.com/memorias-da-terra",
    ferramentasTecnologias: [
      { categoria: "Edição de Vídeo", ferramenta: "KDEnlive" },
      { categoria: "Edição de Áudio", ferramenta: "Cockos Reaper" },
      { categoria: "Edição de Texto", ferramenta: "LibreOffice Writer" },
      { categoria: "Inteligências Artificiais", ferramenta: "DeepSeek, Google Gemini" },
    ],
    naMidia: ["/placeholder.svg", "/placeholder.svg", memorias1, memorias2, memorias3, memorias4],
  },
  {
    id: 2,
    title: "Entre Mundos",
    year: 2023,
    roles: ["Argumento", "Pesquisa"],
    tags: ["ficção"],
    coverImage: "/placeholder.svg",
    sinopse: "Uma narrativa onírica que questiona as fronteiras entre realidade e imaginação.",
    contexto: "Inspirado em relatos de experiências vividas durante isolamento social, o filme explora as tensões entre o mundo interior e exterior através de uma linguagem visual poética.",
    description: "Narrativa ficcional que explora as fronteiras entre o real e o imaginário.",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg", entre1, entre2, entre3, entre4],
    equipe: [
      { nome: "Ana Costa", funcao: "Direção" },
      { nome: "Carlos Mendes", funcao: "Direção de Arte" },
      { nome: "Patricia Souza", funcao: "Direção de Fotografia" },
      { nome: "Rodrigo Batista", funcao: "Montagem" },
      { nome: "Luciana Rocha", funcao: "Som Direto" },
      { nome: "Fernando Cardoso", funcao: "Trilha Sonora Original" },
      { nome: "Mariana Pinto", funcao: "Produção Executiva" },
    ],
    fichaTecnica: {
      corFilmada: "preto e branco",
      origem: "Rio de Janeiro/Brasil",
      anoProducao: 2023,
      genero: "Ficção",
      duracao: 92,
      classificacao: "+14",
      distribuicao: "Cinematográfica ABC",
    },
    linkAcesso: "https://example.com/entre-mundos",
    ferramentasTecnologias: [
      { categoria: "Edição de Vídeo", ferramenta: "DaVinci Resolve" },
      { categoria: "Edição de Áudio", ferramenta: "Pro Tools" },
      { categoria: "Edição de Texto", ferramenta: "LibreOffice Writer" },
      { categoria: "Inteligências Artificiais", ferramenta: "ElevenLabs, SunoAI" },
      { categoria: "Efeitos Visuais", ferramenta: "After Effects" },
    ],
    naMidia: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", entre1, entre2, entre3, entre4],
  },
  {
    id: 3,
    title: "Antropologia Visual",
    year: 2023,
    roles: ["Direção", "Técnico de som"],
    tags: ["videoaula"],
    coverImage: "/placeholder.svg",
    sinopse: "Série educativa sobre metodologias contemporâneas em pesquisa visual.",
    contexto: "Desenvolvido para capacitação de estudantes de graduação em Ciências Sociais, o projeto apresenta técnicas e reflexões sobre o uso de imagens em pesquisa antropológica, desde a etnografia visual até documentários participativos.",
    description: "Série de videoaulas sobre metodologias em antropologia visual.",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", antropologia1, antropologia2, antropologia3, antropologia4],
    equipe: [
      { nome: "Prof. Dr. Ricardo Alves", funcao: "Conteudista" },
      { nome: "Camila Ferreira", funcao: "Assistente de Produção" },
      { nome: "Diego Santos", funcao: "Captação de Imagem" },
      { nome: "Laura Martins", funcao: "Design Gráfico" },
      { nome: "Paulo Henrique", funcao: "Edição" },
    ],
    fichaTecnica: {
      corFilmada: "colorida",
      origem: "Brasília/Brasil",
      anoProducao: 2023,
      genero: "Educativo",
      duracao: 45,
      classificacao: "livre",
      distribuicao: "Universidade Federal",
    },
    linkAcesso: "https://example.com/antropologia-visual",
    ferramentasTecnologias: [
      { categoria: "Edição de Vídeo", ferramenta: "KDEnlive" },
      { categoria: "Edição de Áudio", ferramenta: "Audacity" },
      { categoria: "Edição de Texto", ferramenta: "LibreOffice Writer" },
      { categoria: "Design Gráfico", ferramenta: "GIMP" },
      { categoria: "Inteligências Artificiais", ferramenta: "Google Gemini" },
    ],
    naMidia: ["/placeholder.svg", "/placeholder.svg", antropologia1, antropologia2, antropologia3, antropologia4],
  },
  {
    id: 4,
    title: "Patrimônio Vivo",
    year: 2022,
    roles: ["Pesquisa", "Roteiro", "Direção"],
    tags: ["documentário", "institucional"],
    coverImage: "/placeholder.svg",
    sinopse: "Registro audiovisual do patrimônio cultural imaterial brasileiro.",
    contexto: "Encomendado pelo Instituto do Patrimônio Histórico e Artístico Nacional.",
    description: "Produção institucional sobre preservação do patrimônio cultural.",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg", patrimonio1, patrimonio2, patrimonio3, patrimonio4],
    equipe: [
      { nome: "Fernanda Lima", funcao: "Assistente de Direção" },
      { nome: "Roberto Dias", funcao: "Som Direto" },
      { nome: "Juliana Moraes", funcao: "Produção de Campo" },
    ],
    fichaTecnica: {
      corFilmada: "colorida",
      origem: "Salvador/Brasil",
      anoProducao: 2022,
      genero: "Documentário",
      duracao: 52,
      classificacao: "livre",
      distribuicao: "IPHAN",
    },
    linkAcesso: "https://example.com/patrimonio-vivo",
    ferramentasTecnologias: [
      { categoria: "Edição de Vídeo", ferramenta: "KDEnlive" },
      { categoria: "Edição de Áudio", ferramenta: "Cockos Reaper" },
      { categoria: "Edição de Texto", ferramenta: "LibreOffice Writer" },
      { categoria: "Inteligências Artificiais", ferramenta: "DeepSeek, Google Gemini, ElevenLabs" },
    ],
    naMidia: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", patrimonio1, patrimonio2, patrimonio3, patrimonio4],
  },
];

const allTags: FilmTag[] = ["documentário", "ficção", "videoaula", "institucional"];

const Audiovisual = () => {
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const [selectedTags, setSelectedTags] = useState<FilmTag[]>([]);
  const [selectedMidiaImage, setSelectedMidiaImage] = useState<{ src: string; alt: string; index: number } | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{ src: string; alt: string; index: number } | null>(null);

  const toggleTag = (tag: FilmTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredFilms = films
    .filter((film) =>
      selectedTags.length === 0
        ? true
        : selectedTags.some((tag) => film.tags.includes(tag))
    )
    .sort((a, b) => b.year - a.year);

  return (
    <section id="audiovisual" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Audiovisual
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Produções audiovisuais que exploram narrativas visuais e culturais
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in">
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={() => toggleTag(tag)}
            >
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Galeria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFilms.map((film, index) => (
            <div
              key={film.id}
              className="group relative rounded-lg overflow-hidden cursor-pointer animate-fade-in hover-scale"
              style={{ 
                animationDelay: `${index * 100}ms`,
                aspectRatio: "16/10"
              }}
              onClick={() => setSelectedFilm(film)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${film.coverImage})`,
                  filter: "blur(2px)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                <h3 className="text-2xl font-serif font-bold leading-tight">
                  {film.title}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold">{film.year}</span>
                    <span className="text-white/60">•</span>
                    <span className="text-white/90">{film.roles.join(", ")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {film.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFilms.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            Nenhum filme encontrado com os filtros selecionados.
          </p>
        )}

        <Dialog open={selectedFilm !== null} onOpenChange={() => setSelectedFilm(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
            {selectedFilm && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-serif">
                    {selectedFilm.title}
                  </DialogTitle>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="text-sm text-muted-foreground">
                      {selectedFilm.year}
                    </span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedFilm.roles.join(", ")}
                    </span>
                    <div className="flex gap-1">
                      {selectedFilm.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  {/* Sinopse */}
                  <div>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <FilmIcon className="w-4 h-4" />
                      Sinopse
                    </h4>
                    <p className="text-muted-foreground">{selectedFilm.sinopse}</p>
                  </div>

                  {/* Contexto */}
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Contexto</h4>
                    <p className="text-muted-foreground">{selectedFilm.contexto}</p>
                  </div>

                  <Separator />

                  {/* Ficha Técnica */}
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Ficha Técnica</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Cor Filmada:</span>
                        <span className="text-muted-foreground capitalize">{selectedFilm.fichaTecnica.corFilmada}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Origem:</span>
                        <span className="text-muted-foreground">{selectedFilm.fichaTecnica.origem}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Ano de Produção:</span>
                        <span className="text-muted-foreground">{selectedFilm.fichaTecnica.anoProducao}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Gênero:</span>
                        <span className="text-muted-foreground">{selectedFilm.fichaTecnica.genero}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">Duração:</span>
                        <span className="text-muted-foreground">{selectedFilm.fichaTecnica.duracao} minutos</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Classificação:</span>
                        <Badge variant="outline">{selectedFilm.fichaTecnica.classificacao}</Badge>
                      </div>
                      <div className="flex items-center gap-2 md:col-span-2">
                        <span className="font-medium">Distribuição:</span>
                        <span className="text-muted-foreground">{selectedFilm.fichaTecnica.distribuicao}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Equipe/Créditos */}
                  {selectedFilm.equipe.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Créditos
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {selectedFilm.equipe.map((membro, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <span className="font-medium min-w-[120px]">{membro.funcao}:</span>
                            <span className="text-muted-foreground">{membro.nome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Separator />

                  {/* Ferramentas e Tecnologias */}
                  {selectedFilm.ferramentasTecnologias.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Wrench className="w-4 h-4" />
                        Ferramentas e Tecnologias
                      </h4>
                      <div className="space-y-3">
                        {selectedFilm.ferramentasTecnologias.map((tool, index) => (
                          <div key={index} className="bg-muted/50 rounded-lg p-3">
                            <span className="font-medium text-sm text-primary">{tool.categoria}:</span>
                            <span className="text-sm text-muted-foreground ml-2">{tool.ferramenta}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedFilm.linkAcesso && (
                    <>
                      <Separator />
                      <div>
                        <Button variant="default" asChild className="w-full">
                          <a
                            href={selectedFilm.linkAcesso}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Acessar Filme
                          </a>
                        </Button>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Galeria */}
                  {selectedFilm.gallery.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Galeria de Fotos</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {selectedFilm.gallery.map((image, index) => (
                          <div
                            key={index}
                            className="relative aspect-video rounded-lg overflow-hidden border hover-scale cursor-pointer"
                            onClick={() => setSelectedGalleryImage({ 
                              src: image, 
                              alt: `${selectedFilm.title} - Foto ${index + 1}`,
                              index 
                            })}
                          >
                            <img
                              src={image}
                              alt={`${selectedFilm.title} - Foto ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Na Mídia */}
                  {selectedFilm.naMidia.length > 0 && (
                    <>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                          <Newspaper className="w-4 h-4" />
                          Na Mídia
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {selectedFilm.naMidia.map((image, index) => (
                            <div
                              key={index}
                              className="relative aspect-square rounded-lg overflow-hidden border hover-scale cursor-pointer"
                              onClick={() => setSelectedMidiaImage({ 
                                src: image, 
                                alt: `Divulgação ${index + 1} - ${selectedFilm.title}`,
                                index 
                              })}
                            >
                              <img
                                src={image}
                                alt={`Divulgação ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Dialog para ampliar imagem da mídia */}
        <Dialog open={!!selectedMidiaImage} onOpenChange={() => setSelectedMidiaImage(null)}>
          <DialogContent className="max-w-6xl p-2">
            {selectedMidiaImage && selectedFilm && (
              <div className="relative w-full">
                <img
                  src={selectedMidiaImage.src}
                  alt={selectedMidiaImage.alt}
                  className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                />
                {selectedFilm.naMidia.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => {
                        const newIndex = selectedMidiaImage.index === 0 
                          ? selectedFilm.naMidia.length - 1 
                          : selectedMidiaImage.index - 1;
                        setSelectedMidiaImage({
                          src: selectedFilm.naMidia[newIndex],
                          alt: `Divulgação ${newIndex + 1} - ${selectedFilm.title}`,
                          index: newIndex
                        });
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => {
                        const newIndex = selectedMidiaImage.index === selectedFilm.naMidia.length - 1 
                          ? 0 
                          : selectedMidiaImage.index + 1;
                        setSelectedMidiaImage({
                          src: selectedFilm.naMidia[newIndex],
                          alt: `Divulgação ${newIndex + 1} - ${selectedFilm.title}`,
                          index: newIndex
                        });
                      }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Dialog para ampliar imagem da galeria */}
        <Dialog open={!!selectedGalleryImage} onOpenChange={() => setSelectedGalleryImage(null)}>
          <DialogContent className="max-w-6xl p-2">
            {selectedGalleryImage && selectedFilm && (
              <div className="relative w-full">
                <img
                  src={selectedGalleryImage.src}
                  alt={selectedGalleryImage.alt}
                  className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                />
                {selectedFilm.gallery.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => {
                        const newIndex = selectedGalleryImage.index === 0 
                          ? selectedFilm.gallery.length - 1 
                          : selectedGalleryImage.index - 1;
                        setSelectedGalleryImage({
                          src: selectedFilm.gallery[newIndex],
                          alt: `${selectedFilm.title} - Foto ${newIndex + 1}`,
                          index: newIndex
                        });
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => {
                        const newIndex = selectedGalleryImage.index === selectedFilm.gallery.length - 1 
                          ? 0 
                          : selectedGalleryImage.index + 1;
                        setSelectedGalleryImage({
                          src: selectedFilm.gallery[newIndex],
                          alt: `${selectedFilm.title} - Foto ${newIndex + 1}`,
                          index: newIndex
                        });
                      }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Audiovisual;
