import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Info, Briefcase, FileText, Users, Wrench, Newspaper } from "lucide-react";

type ActivityTag = "oficina" | "curso" | "exposição";

interface Tool {
  category: string;
  description: string;
}

interface EducationalActivity {
  id: number;
  title: string;
  year: number;
  type: string;
  roles: string[]; // Funções exercidas
  tags: ActivityTag[];
  shortDescription: string;
  context: string; // Contexto da atividade
  syllabus?: string; // Ementa
  team?: string[]; // Equipe
  tools?: Tool[]; // Ferramentas e tecnologias
  mediaGallery?: string[]; // Na Mídia - imagens de divulgação
  gallery: string[];
}

const activities: EducationalActivity[] = [
  {
    id: 1,
    title: "Narrativas Visuais na Comunidade",
    year: 2024,
    type: "Oficina",
    roles: ["Instrutor", "Fotógrafo Documentarista"],
    tags: ["oficina"],
    shortDescription: "Oficina de fotografia e narrativas visuais com comunidades locais.",
    context: "Esta oficina foi realizada em parceria com centros culturais comunitários, visando capacitar moradores locais em técnicas de fotografia documental. O projeto surgiu da demanda da própria comunidade em registrar suas histórias e transformações urbanas.",
    syllabus: "Módulo 1: Fundamentos da fotografia documental; Módulo 2: Narrativas visuais e storytelling; Módulo 3: Ética na fotografia social; Módulo 4: Edição e pós-produção; Módulo 5: Projeto final e exposição comunitária.",
    team: ["Ana Silva (Coordenação)", "Pedro Santos (Assistente)", "Maria Costa (Produção)"],
    tools: [
      { category: "Edição de Fotografias", description: "RawTherapee, GIMP" },
      { category: "Equipamento Fotográfico", description: "Canon EOS Rebel T5i + objetiva Canon EF-S 18-55mm f/3.5-5.6 IS STM" },
      { category: "Apresentações", description: "LibreOffice Impress" }
    ],
    mediaGallery: ["/placeholder.svg", "/placeholder.svg"],
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: 2,
    title: "Antropologia Visual Aplicada",
    year: 2023,
    type: "Curso",
    roles: ["Professor", "Pesquisador"],
    tags: ["curso"],
    shortDescription: "Curso de extensão universitária sobre metodologias em antropologia visual.",
    context: "Curso oferecido como parte do programa de extensão da universidade, destinado a estudantes de graduação e pós-graduação em Ciências Sociais, Comunicação e áreas afins. O foco foi em metodologias contemporâneas de pesquisa visual.",
    syllabus: "Unidade 1: História e teoria da antropologia visual; Unidade 2: Métodos etnográficos visuais; Unidade 3: Filme etnográfico; Unidade 4: Fotografia antropológica; Unidade 5: Ética e representação; Unidade 6: Projeto de pesquisa aplicado.",
    team: ["Dr. João Oliveira (Co-coordenador)", "Dra. Carla Mendes (Tutora)"],
    tools: [
      { category: "Filmagem", description: "Sony A6400, DJI Osmo Mobile" },
      { category: "Edição de Vídeo", description: "DaVinci Resolve" },
      { category: "Análise Qualitativa", description: "Atlas.ti" }
    ],
    mediaGallery: ["/placeholder.svg"],
    gallery: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: 3,
    title: "Memórias e Identidades",
    year: 2023,
    type: "Oficina",
    roles: ["Curador", "Facilitador", "Designer de Exposição"],
    tags: ["oficina", "exposição"],
    shortDescription: "Oficina seguida de exposição sobre memória e identidade cultural.",
    context: "Projeto desenvolvido em um museu comunitário com o objetivo de resgatar memórias locais através de diferentes linguagens visuais. A oficina culminou em uma exposição coletiva que ficou aberta ao público por dois meses.",
    syllabus: "Dia 1: Memória e identidade cultural; Dia 2: Técnicas de coleta de histórias orais; Dia 3: Produção visual colaborativa; Dia 4: Curadoria participativa; Dia 5: Montagem da exposição.",
    team: ["Laura Fernandes (Co-curadora)", "Roberto Lima (Montagem)", "Sofia Alves (Comunicação)"],
    tools: [
      { category: "Design Gráfico", description: "Inkscape, Scribus" },
      { category: "Fotografia", description: "Nikon D3500 + AF-P DX 18-55mm f/3.5-5.6G VR" },
      { category: "Iluminação", description: "Kit Godox SL-60W" }
    ],
    mediaGallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  },
];

const allTags: ActivityTag[] = ["oficina", "curso", "exposição"];

const EducationalActions = () => {
  const [selectedActivity, setSelectedActivity] = useState<EducationalActivity | null>(null);
  const [selectedTags, setSelectedTags] = useState<ActivityTag[]>([]);

  const toggleTag = (tag: ActivityTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredActivities = activities
    .filter((activity) =>
      selectedTags.length === 0
        ? true
        : selectedTags.some((tag) => activity.tags.includes(tag))
    )
    .sort((a, b) => b.year - a.year);

  return (
    <section id="educational-actions" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Ações Educativas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Atividades de formação e compartilhamento de conhecimento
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

        {/* Lista de Atividades */}
        <div className="space-y-6">
          {filteredActivities.map((activity, index) => (
            <div
              key={activity.id}
              className="bg-card rounded-lg border p-6 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-semibold text-primary">
                      {activity.year}
                    </span>
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {activity.type}
                    </span>
                    <div className="flex gap-1">
                      {activity.tags.map((tag) => (
                        <span key={tag} className="text-xs text-muted-foreground">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold mb-2">
                    {activity.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {activity.roles.map((role, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        <Briefcase className="w-3 h-3 mr-1" />
                        {role}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground">
                    {activity.shortDescription}
                  </p>
                </div>
                <Button
                  variant="default"
                  className="md:flex-shrink-0"
                  onClick={() => setSelectedActivity(activity)}
                >
                  <Info className="w-4 h-4" />
                  Mais informações
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            Nenhuma atividade encontrada com os filtros selecionados.
          </p>
        )}

        {/* Modal de Detalhes */}
        <Dialog open={selectedActivity !== null} onOpenChange={() => setSelectedActivity(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedActivity && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-serif">
                    {selectedActivity.title}
                  </DialogTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-sm text-muted-foreground">
                      {selectedActivity.year}
                    </span>
                    <Badge variant="secondary">{selectedActivity.type}</Badge>
                    <div className="flex gap-1">
                      {selectedActivity.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  {/* Atuação/Função */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      Atuação/Função
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedActivity.roles.map((role, idx) => (
                        <Badge key={idx} variant="secondary">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Contexto da Atividade */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      Contexto da Atividade
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">{selectedActivity.context}</p>
                  </div>

                  {/* Ementa */}
                  {selectedActivity.syllabus && (
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Ementa
                      </h4>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{selectedActivity.syllabus}</p>
                    </div>
                  )}

                  {/* Equipe */}
                  {selectedActivity.team && selectedActivity.team.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Users className="w-5 h-5 text-primary" />
                        Equipe
                      </h4>
                      <ul className="space-y-2">
                        {selectedActivity.team.map((member, idx) => (
                          <li key={idx} className="text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {member}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Ferramentas e Tecnologias */}
                  {selectedActivity.tools && selectedActivity.tools.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Wrench className="w-5 h-5 text-primary" />
                        Ferramentas e Tecnologias Utilizadas
                      </h4>
                      <div className="space-y-3">
                        {selectedActivity.tools.map((tool, idx) => (
                          <div key={idx} className="bg-muted/50 rounded-lg p-3">
                            <span className="font-medium text-sm text-primary">{tool.category}:</span>
                            <span className="text-sm text-muted-foreground ml-2">{tool.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Na Mídia */}
                  {selectedActivity.mediaGallery && selectedActivity.mediaGallery.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <Newspaper className="w-5 h-5 text-primary" />
                        Na Mídia
                      </h4>
                      <Carousel className="w-full">
                        <CarouselContent>
                          {selectedActivity.mediaGallery.map((image, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                              <div className="aspect-video rounded-lg overflow-hidden border">
                                <img
                                  src={image}
                                  alt={`Divulgação na mídia ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                      <p className="text-xs text-muted-foreground mt-2 text-center">
                        Registros de divulgação em jornais, mídias sociais e realização do evento
                      </p>
                    </div>
                  )}

                  {/* Galeria de Fotos */}
                  {selectedActivity.gallery.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-4">Galeria de Fotos</h4>
                      <Carousel className="w-full">
                        <CarouselContent>
                          {selectedActivity.gallery.map((image, index) => (
                            <CarouselItem key={index}>
                              <div className="aspect-video rounded-lg overflow-hidden">
                                <img
                                  src={image}
                                  alt={`${selectedActivity.title} - Foto ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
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

export default EducationalActions;