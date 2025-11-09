import { Code2, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  SiReact, 
  SiTypescript, 
  SiTailwindcss, 
  SiSupabase, 
  SiJavascript, 
  SiNodedotjs, 
  SiMongodb, 
  SiExpress, 
  SiMapbox, 
  SiPython, 
  SiPostgresql 
} from "react-icons/si";
import { IconType } from "react-icons";

interface Technology {
  name: string;
  icon: IconType;
}

interface ProgrammingProject {
  id: number;
  title: string;
  year: number;
  technologies: Technology[];
  description: string;
  mockupImage: string;
  repositoryUrl: string;
  liveUrl?: string;
}

const projects: ProgrammingProject[] = [
  {
    id: 1,
    title: "Sistema de Catalogação Digital",
    year: 2024,
    technologies: [
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Supabase", icon: SiSupabase },
    ],
    description: "Plataforma web para catalogação e gestão de acervos fotográficos etnográficos, permitindo organização, busca avançada e compartilhamento de imagens.",
    mockupImage: "/placeholder.svg",
    repositoryUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: 2,
    title: "Narrativas Interativas",
    year: 2023,
    technologies: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Express", icon: SiExpress },
    ],
    description: "Aplicação interativa para construção colaborativa de narrativas visuais, integrando mídias diversas e ferramentas de anotação.",
    mockupImage: "/placeholder.svg",
    repositoryUrl: "https://github.com",
  },
  {
    id: 3,
    title: "Mapa Cultural Colaborativo",
    year: 2023,
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Mapbox", icon: SiMapbox },
      { name: "Python", icon: SiPython },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
    description: "Plataforma de mapeamento colaborativo de manifestações culturais e patrimônios locais, com geolocalização e upload de conteúdo.",
    mockupImage: "/placeholder.svg",
    repositoryUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];

const Programming = () => {
  return (
    <section id="programming" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Programação
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Projetos e aplicações desenvolvidas
          </p>
        </div>

        {/* Lista de Projetos */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="bg-card rounded-lg border shadow-sm overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Mockup/Design */}
                <div className="order-2 lg:order-1 p-6 lg:p-8 flex items-center justify-center bg-muted/30">
                  <div className="w-full aspect-video rounded-lg overflow-hidden shadow-lg hover-scale">
                    <img
                      src={project.mockupImage}
                      alt={`${project.title} mockup`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Informações do Projeto */}
                <div className="order-1 lg:order-2 p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <Code2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-primary">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-3xl font-serif font-bold mb-4">
                    {project.title}
                  </h3>

                  {/* Tecnologias */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                      Tecnologias
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => {
                        const TechIcon = tech.icon;
                        return (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                          >
                            <TechIcon className="w-4 h-4" />
                            <span>{tech.name}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">
                    {project.description}
                  </p>

                  {/* Links */}
                  <div className="flex flex-wrap gap-3">
                    <Button variant="default" asChild>
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        Código Fonte
                      </a>
                    </Button>
                    {project.liveUrl && (
                      <Button variant="outline" asChild>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Ver Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programming;