import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search } from "lucide-react";

interface ThematicAxis {
  axis: string;
  description: string;
}

interface ResearchProject {
  id: number;
  title: string;
  year: number;
  description: string;
  keywords: string[];
  thematicAxes: ThematicAxis[];
}

const researchProjects: ResearchProject[] = [
  {
    id: 1,
    title: "Antropologia Multiespécie e Infraestruturas Urbanas",
    year: 2024,
    description: "Investigação sobre as relações entre humanos e não-humanos em contextos urbanos contemporâneos, com foco em infraestruturas hídricas e gestão de resíduos através de metodologias etnográficas e produção audiovisual.",
    keywords: [
      "multiespécies",
      "etnografia",
      "infraestruturas",
      "urbano",
      "audiovisual",
      "água",
      "resíduos",
      "antropoceno",
      "participação",
      "commons"
    ],
    thematicAxes: [
      {
        axis: "ecologia, meio, ambiente e natureza",
        description: "relações multiespécies, solarpunk e ciência fabulativa, agricultura e agroecologia, bens comuns, compostagem, gestão e logística dos resíduo, águas e infraestruturas hídricas, antropoceno, policrise"
      },
      {
        axis: "infraestruturas e territórios",
        description: "errâncias, derivas, mapas, fronteiras, margens, (infra)estruturas, ruínas, construções, projetos, circulação, andabilidade"
      },
      {
        axis: "fotografia, cinema e produção audiovisual",
        description: "áudio, sons, sonoridades, ruídos e paisagens sonoras, música e musicalidades, fotografia e documentários"
      },
      {
        axis: "design e informação",
        description: "sistemas, redes, acessibilidade, interfaces, arquiteturas, encontrabilidade, conexões, dados, informações, gráficos, imagens, algoritmos, modelos e grafos"
      },
      {
        axis: "questões e métodos organizacionais",
        description: "metodologias de autogestão, metodologias participativas, facilitação, comunicação não-violenta, sociocracia e holocracia, burocracia, liderança e hierarquia, gestão de projetos, horizontalidade e verticalidade, produção, gestão e distribuição em diferentes contextos e escalas"
      },
      {
        axis: "jogos, jogabilidades e etnografias lúdicas",
        description: "ludicidade, game studies, mecânicas e dinâmicas de jogo, roleplay e performance, mundos virtuais, gamificação, design de jogos, narrativas interativas, comunidades e culturas de jogo, etnografias digitais, modding e criação coletiva, experiências imersivas, experimentação lúdica, acessibilidade, imersão, tatibilidade"
      }
    ]
  },
  {
    id: 2,
    title: "Jogos, Ludicidade e Etnografias Digitais",
    year: 2023,
    description: "Pesquisa sobre práticas lúdicas em comunidades digitais, explorando mecânicas de jogo, design participativo e narrativas interativas através de metodologias etnográficas aplicadas a mundos virtuais.",
    keywords: [
      "jogos",
      "ludicidade",
      "etnografia digital",
      "comunidades",
      "design participativo",
      "mundos virtuais",
      "narrativas",
      "imersão",
      "roleplay",
      "gamificação"
    ],
    thematicAxes: [
      {
        axis: "ecologia, meio, ambiente e natureza",
        description: "relações multiespécies, solarpunk e ciência fabulativa, agricultura e agroecologia, bens comuns, compostagem, gestão e logística dos resíduo, águas e infraestruturas hídricas, antropoceno, policrise"
      },
      {
        axis: "infraestruturas e territórios",
        description: "errâncias, derivas, mapas, fronteiras, margens, (infra)estruturas, ruínas, construções, projetos, circulação, andabilidade"
      },
      {
        axis: "fotografia, cinema e produção audiovisual",
        description: "áudio, sons, sonoridades, ruídos e paisagens sonoras, música e musicalidades, fotografia e documentários"
      },
      {
        axis: "design e informação",
        description: "sistemas, redes, acessibilidade, interfaces, arquiteturas, encontrabilidade, conexões, dados, informações, gráficos, imagens, algoritmos, modelos e grafos"
      },
      {
        axis: "questões e métodos organizacionais",
        description: "metodologias de autogestão, metodologias participativas, facilitação, comunicação não-violenta, sociocracia e holocracia, burocracia, liderança e hierarquia, gestão de projetos, horizontalidade e verticalidade, produção, gestão e distribuição em diferentes contextos e escalas"
      },
      {
        axis: "jogos, jogabilidades e etnografias lúdicas",
        description: "ludicidade, game studies, mecânicas e dinâmicas de jogo, roleplay e performance, mundos virtuais, gamificação, design de jogos, narrativas interativas, comunidades e culturas de jogo, etnografias digitais, modding e criação coletiva, experiências imersivas, experimentação lúdica, acessibilidade, imersão, tatibilidade"
      }
    ]
  },
  {
    id: 3,
    title: "Design de Informação e Acessibilidade em Plataformas Digitais",
    year: 2022,
    description: "Pesquisa focada em arquiteturas de informação, encontrabilidade e experiências acessíveis em interfaces digitais, explorando conexões entre design, dados e inclusão através de metodologias participativas.",
    keywords: [
      "design de informação",
      "acessibilidade",
      "interfaces",
      "arquitetura da informação",
      "encontrabilidade",
      "UX",
      "dados",
      "inclusão",
      "participação",
      "sistemas"
    ],
    thematicAxes: [
      {
        axis: "ecologia, meio, ambiente e natureza",
        description: "relações multiespécies, solarpunk e ciência fabulativa, agricultura e agroecologia, bens comuns, compostagem, gestão e logística dos resíduo, águas e infraestruturas hídricas, antropoceno, policrise"
      },
      {
        axis: "infraestruturas e territórios",
        description: "errâncias, derivas, mapas, fronteiras, margens, (infra)estruturas, ruínas, construções, projetos, circulação, andabilidade"
      },
      {
        axis: "fotografia, cinema e produção audiovisual",
        description: "áudio, sons, sonoridades, ruídos e paisagens sonoras, música e musicalidades, fotografia e documentários"
      },
      {
        axis: "design e informação",
        description: "sistemas, redes, acessibilidade, interfaces, arquiteturas, encontrabilidade, conexões, dados, informações, gráficos, imagens, algoritmos, modelos e grafos"
      },
      {
        axis: "questões e métodos organizacionais",
        description: "metodologias de autogestão, metodologias participativas, facilitação, comunicação não-violenta, sociocracia e holocracia, burocracia, liderança e hierarquia, gestão de projetos, horizontalidade e verticalidade, produção, gestão e distribuição em diferentes contextos e escalas"
      },
      {
        axis: "jogos, jogabilidades e etnografias lúdicas",
        description: "ludicidade, game studies, mecânicas e dinâmicas de jogo, roleplay e performance, mundos virtuais, gamificação, design de jogos, narrativas interativas, comunidades e culturas de jogo, etnografias digitais, modding e criação coletiva, experiências imersivas, experimentação lúdica, acessibilidade, imersão, tatibilidade"
      }
    ]
  },
  {
    id: 4,
    title: "Metodologias Participativas e Gestão Colaborativa",
    year: 2021,
    description: "Investigação sobre práticas de autogestão, facilitação e metodologias participativas em organizações horizontais, analisando dinâmicas de poder, comunicação não-violenta e processos decisórios coletivos em diferentes escalas.",
    keywords: [
      "autogestão",
      "metodologias participativas",
      "facilitação",
      "comunicação não-violenta",
      "sociocracia",
      "horizontalidade",
      "gestão colaborativa",
      "processos decisórios",
      "organizações",
      "coletivos"
    ],
    thematicAxes: [
      {
        axis: "ecologia, meio, ambiente e natureza",
        description: "relações multiespécies, solarpunk e ciência fabulativa, agricultura e agroecologia, bens comuns, compostagem, gestão e logística dos resíduo, águas e infraestruturas hídricas, antropoceno, policrise"
      },
      {
        axis: "infraestruturas e territórios",
        description: "errâncias, derivas, mapas, fronteiras, margens, (infra)estruturas, ruínas, construções, projetos, circulação, andabilidade"
      },
      {
        axis: "fotografia, cinema e produção audiovisual",
        description: "áudio, sons, sonoridades, ruídos e paisagens sonoras, música e musicalidades, fotografia e documentários"
      },
      {
        axis: "design e informação",
        description: "sistemas, redes, acessibilidade, interfaces, arquiteturas, encontrabilidade, conexões, dados, informações, gráficos, imagens, algoritmos, modelos e grafos"
      },
      {
        axis: "questões e métodos organizacionais",
        description: "metodologias de autogestão, metodologias participativas, facilitação, comunicação não-violenta, sociocracia e holocracia, burocracia, liderança e hierarquia, gestão de projetos, horizontalidade e verticalidade, produção, gestão e distribuição em diferentes contextos e escalas"
      },
      {
        axis: "jogos, jogabilidades e etnografias lúdicas",
        description: "ludicidade, game studies, mecânicas e dinâmicas de jogo, roleplay e performance, mundos virtuais, gamificação, design de jogos, narrativas interativas, comunidades e culturas de jogo, etnografias digitais, modding e criação coletiva, experiências imersivas, experimentação lúdica, acessibilidade, imersão, tatibilidade"
      }
    ]
  }
];

const ResearchProjects = () => {
  // Ordenar projetos automaticamente por ano (mais recente primeiro)
  const sortedProjects = [...researchProjects].sort((a, b) => b.year - a.year);

  return (
    <section id="research-projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Pesquisas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Projetos de pesquisa em andamento e concluídos, explorando diferentes metodologias e perspectivas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-card rounded-lg border p-6 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-primary" />
                  <span className="text-sm font-semibold text-primary">{project.year}</span>
                </div>
              </div>

              <h3 className="text-2xl font-serif font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-muted-foreground mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Nuvem de Palavras-chave */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Palavras-chave:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.keywords.map((keyword, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="text-xs"
                      style={{
                        fontSize: `${0.7 + Math.random() * 0.3}rem`,
                        opacity: 0.7 + Math.random() * 0.3
                      }}
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Tabela de Eixos Temáticos */}
              <div>
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground">Eixos Temáticos:</h4>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-bold">Eixo</TableHead>
                        <TableHead className="font-bold">Descrição</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {project.thematicAxes.map((axis, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium align-top text-sm">
                            {axis.axis}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-xs leading-relaxed">
                            {axis.description}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchProjects;
