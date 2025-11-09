import { Card } from "@/components/ui/card";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: 1,
    title: "Padrões Culturais",
    category: "Instalação Multimídia",
    description: "Exploração visual dos padrões geométricos em arte indígena e suas reverberações na cultura digital contemporânea.",
    image: project1,
  },
  {
    id: 2,
    title: "Memória Coletiva",
    category: "Vídeo Instalação",
    description: "Projeto que combina técnicas tradicionais de artesanato com projeções digitais, investigando narrativas de comunidades urbanas.",
    image: project2,
  },
  {
    id: 3,
    title: "Retratos Etnográficos",
    category: "Fotografia Documental",
    description: "Série fotográfica que documenta tradições culturais através de retratos íntimos, unindo rigor antropológico e sensibilidade artística.",
    image: project3,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4">
              Projetos
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Uma seleção de trabalhos que exploram as fronteiras entre pesquisa antropológica
              e expressão artística multimídia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <p className="text-sm font-medium text-accent mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-serif font-semibold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
