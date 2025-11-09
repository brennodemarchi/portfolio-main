import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Award, Briefcase, GraduationCap, Languages, Users, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface Language {
  name: string;
  level: string;
  cefr: string;
}

interface ProfessionalPreparation {
  title: string;
  institution: string;
  year: string;
  description?: string;
}

interface Experience {
  position: string;
  company: string;
  location: string;
  period: string;
  description: string;
  activities?: string[];
}

interface Award {
  title: string;
  organization: string;
  year: string;
  description?: string;
}

interface ResearchGroup {
  name: string;
  institution: string;
  period: string;
  role: string;
  description?: string;
}

interface Training {
  title: string;
  institution: string;
  year: string;
  hours: string;
  category: "ciências sociais" | "produção cultural" | "artes e audiovisual" | "gestão de projetos" | "computação e informação";
  description?: string;
}

const languages: Language[] = [
  { name: "Português", level: "Nativo", cefr: "C2" },
  { name: "Inglês", level: "Fluente", cefr: "C2" },
  { name: "Espanhol", level: "Avançado", cefr: "B2" },
  { name: "Francês", level: "Intermediário", cefr: "B1-B2" },
  { name: "Italiano", level: "Iniciante", cefr: "A1-A2" },
  { name: "Russo", level: "Curioso", cefr: "A0-A1" }
];

const professionalPreparation: ProfessionalPreparation[] = [
  {
    title: "Doutorado em Comunicação",
    institution: "Universidade Federal do Rio de Janeiro",
    year: "2018 - 2022",
    description: "Tese sobre narrativas audiovisuais contemporâneas"
  },
  {
    title: "Mestrado em Cinema e Audiovisual",
    institution: "Universidade Federal Fluminense",
    year: "2015 - 2017",
    description: "Dissertação sobre cinema documentário brasileiro"
  },
  {
    title: "Bacharelado em Comunicação Social",
    institution: "Universidade de São Paulo",
    year: "2011 - 2014"
  }
];

const experiences: Experience[] = [
  {
    position: "Professor Adjunto",
    company: "Universidade Federal do Rio de Janeiro",
    location: "Rio de Janeiro, RJ",
    period: "2022 - Presente",
    description: "Docência em cursos de graduação e pós-graduação em Comunicação",
    activities: [
      "Ministrar disciplinas de Teoria da Comunicação e Audiovisual",
      "Orientação de trabalhos de conclusão de curso",
      "Coordenação de projetos de extensão universitária"
    ]
  },
  {
    position: "Pesquisador Visitante",
    company: "Universidad de Buenos Aires",
    location: "Buenos Aires, Argentina",
    period: "2020 - 2021",
    description: "Pesquisa em narrativas audiovisuais latino-americanas"
  },
  {
    position: "Professor Substituto",
    company: "Universidade Federal Fluminense",
    location: "Niterói, RJ",
    period: "2018 - 2020",
    description: "Ensino de disciplinas de produção audiovisual"
  }
];

const awards: Award[] = [
  {
    title: "Prêmio CAPES de Tese",
    organization: "CAPES - Coordenação de Aperfeiçoamento de Pessoal de Nível Superior",
    year: "2023",
    description: "Reconhecimento pela excelência da tese de doutorado"
  },
  {
    title: "Bolsa de Doutorado Sanduíche",
    organization: "CAPES",
    year: "2020",
    description: "Pesquisa desenvolvida na Universidad de Buenos Aires"
  },
  {
    title: "Bolsa de Mestrado",
    organization: "CNPq - Conselho Nacional de Desenvolvimento Científico e Tecnológico",
    year: "2015 - 2017"
  },
  {
    title: "Menção Honrosa - Trabalho de Conclusão de Curso",
    organization: "Universidade de São Paulo",
    year: "2014"
  }
];

const researchGroups: ResearchGroup[] = [
  {
    name: "Grupo de Pesquisa em Narrativas Audiovisuais",
    institution: "UFRJ",
    period: "2022 - Presente",
    role: "Coordenador",
    description: "Pesquisa sobre novas formas de narrativa no audiovisual contemporâneo"
  },
  {
    name: "Laboratório de Estudos em Comunicação e Cultura",
    institution: "UFF",
    period: "2018 - 2022",
    role: "Pesquisador",
    description: "Investigação sobre cultura visual e práticas midiáticas"
  },
  {
    name: "Núcleo de Estudos em Cinema Latino-americano",
    institution: "Universidad de Buenos Aires",
    period: "2020 - 2021",
    role: "Pesquisador Visitante"
  }
];

const trainings: Training[] = [
  {
    title: "Metodologias Ativas no Ensino Superior",
    institution: "UFRJ - Programa de Capacitação Docente",
    year: "2023",
    hours: "40h",
    category: "ciências sociais"
  },
  {
    title: "Produção de Documentários Digitais",
    institution: "Fundação Getúlio Vargas",
    year: "2022",
    hours: "60h",
    category: "artes e audiovisual"
  },
  {
    title: "Análise Fílmica Avançada",
    institution: "Cinemateca Brasileira",
    year: "2021",
    hours: "30h",
    category: "artes e audiovisual"
  },
  {
    title: "Ferramentas Digitais para Pesquisa Acadêmica",
    institution: "CAPES",
    year: "2020",
    hours: "20h",
    category: "computação e informação"
  },
  {
    title: "Gestão Cultural e Políticas Públicas",
    institution: "MinC - Ministério da Cultura",
    year: "2023",
    hours: "50h",
    category: "produção cultural"
  },
  {
    title: "Metodologia de Projetos Socioculturais",
    institution: "SESC",
    year: "2022",
    hours: "35h",
    category: "gestão de projetos"
  },
  {
    title: "Sociologia da Arte Contemporânea",
    institution: "Instituto de Artes UERJ",
    year: "2021",
    hours: "45h",
    category: "ciências sociais"
  },
  {
    title: "Economia Criativa e Cultura",
    institution: "SEBRAE",
    year: "2020",
    hours: "30h",
    category: "produção cultural"
  }
];

// 🎨 CONFIGURAÇÃO DE CORES DOS CARDS - Edite aqui para personalizar as cores
const CARD_COLORS = {
  "ciências sociais": {
    background: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-100 dark:border-blue-900/30",
    badge: "bg-blue-100/70 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-blue-200/50 dark:border-blue-800/30"
  },
  "produção cultural": {
    background: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-100 dark:border-purple-900/30",
    badge: "bg-purple-100/70 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-800/30"
  },
  "artes e audiovisual": {
    background: "bg-pink-50 dark:bg-pink-950/30",
    border: "border-pink-100 dark:border-pink-900/30",
    badge: "bg-pink-100/70 dark:bg-pink-900/50 text-pink-700 dark:text-pink-300 border-pink-200/50 dark:border-pink-800/30"
  },
  "gestão de projetos": {
    background: "bg-green-50 dark:bg-green-950/30",
    border: "border-green-100 dark:border-green-900/30",
    badge: "bg-green-100/70 dark:bg-green-900/50 text-green-700 dark:text-green-300 border-green-200/50 dark:border-green-800/30"
  },
  "computação e informação": {
    background: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-100 dark:border-amber-900/30",
    badge: "bg-amber-100/70 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 border-amber-200/50 dark:border-amber-800/30"
  }
};

const TrainingsSection = ({ trainings }: { trainings: Training[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  
  const categories = [
    "todos",
    "ciências sociais",
    "produção cultural",
    "artes e audiovisual",
    "gestão de projetos",
    "computação e informação"
  ];

  const filteredTrainings = selectedCategory === "todos" 
    ? trainings 
    : trainings.filter(t => t.category === selectedCategory);

  return (
    <Card id="educacao-continuada" className="scroll-mt-24 animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Educação Continuada e Treinamento Profissional
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Filtros */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              #{category}
            </button>
          ))}
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTrainings.map((training, index) => {
            const colors = CARD_COLORS[training.category];
            return (
              <Card 
                key={index} 
                className={`border ${colors.background} ${colors.border} animate-fade-in transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-base leading-tight mb-2">
                      {training.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {training.institution}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">{training.year}</span>
                    <Badge variant="secondary" className="text-xs">
                      {training.hours}
                    </Badge>
                  </div>

                  <Badge 
                    variant="outline" 
                    className={`text-xs ${colors.badge}`}
                  >
                    #{training.category}
                  </Badge>

                  {training.description && (
                    <p className="text-sm text-muted-foreground pt-2 border-t">
                      {training.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredTrainings.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            Nenhum curso encontrado nesta categoria.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

const ResumeNav = ({ activeSection }: { activeSection: string }) => {
  const sections = [
    { id: "idiomas", label: "Idiomas" },
    { id: "preparacao-profissional", label: "Preparação Profissional" },
    { id: "experiencias", label: "Experiências Profissionais" },
    { id: "premios", label: "Prêmios e Bolsas" },
    { id: "grupos-pesquisa", label: "Grupos de Estudo e Pesquisa" },
    { id: "educacao-continuada", label: "Educação Continuada e Treinamentos" }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 150;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="sticky top-16 z-40 mb-8 bg-background/95 backdrop-blur-md border-b border-border shadow-md animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={cn(
                "px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300",
                activeSection === section.id 
                  ? "bg-primary text-primary-foreground shadow-md scale-105" 
                  : "bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary hover:scale-105"
              )}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Resume = () => {
  const [activeSection, setActiveSection] = useState("idiomas");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "idiomas",
        "preparacao-profissional",
        "experiencias",
        "premios",
        "grupos-pesquisa",
        "educacao-continuada"
      ];

      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="curriculo" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Currículo</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Formação acadêmica, experiência profissional e desenvolvimento contínuo
        </p>

        <ResumeNav activeSection={activeSection} />

        <div className="space-y-8">
          {/* Idiomas */}
          <Card id="idiomas" className="scroll-mt-24 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5" />
                Idiomas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Idioma</TableHead>
                    <TableHead>Nível de Fluência</TableHead>
                    <TableHead className="text-right">CEFR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {languages.map((language, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{language.name}</TableCell>
                      <TableCell>{language.level}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="text-xs">
                          {language.cefr}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Preparação Profissional */}
          <Card id="preparacao-profissional" className="scroll-mt-24 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Preparação Profissional
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {professionalPreparation.map((prep, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold text-lg">{prep.title}</h3>
                    <p className="text-muted-foreground">{prep.institution}</p>
                    <p className="text-sm text-muted-foreground mb-2">{prep.year}</p>
                    {prep.description && (
                      <p className="text-sm">{prep.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experiências Profissionais */}
          <Card id="experiencias" className="scroll-mt-24 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Experiências Profissionais
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold text-lg">{exp.position}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">
                      {exp.location} • {exp.period}
                    </p>
                    <p className="text-sm mt-2">{exp.description}</p>
                    {exp.activities && (
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        {exp.activities.map((activity, i) => (
                          <li key={i} className="text-sm text-muted-foreground">
                            {activity}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Prêmios e Bolsas */}
          <Card id="premios" className="scroll-mt-24 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Prêmios e Bolsas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold">{award.title}</h3>
                    <p className="text-sm text-muted-foreground">{award.organization}</p>
                    <p className="text-sm text-muted-foreground mb-1">{award.year}</p>
                    {award.description && (
                      <p className="text-sm">{award.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Grupos de Estudo e Pesquisa */}
          <Card id="grupos-pesquisa" className="scroll-mt-24 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Grupos de Estudo e Pesquisa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {researchGroups.map((group, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold text-lg">{group.name}</h3>
                    <p className="text-muted-foreground">{group.institution}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline">{group.role}</Badge>
                      <span className="text-sm text-muted-foreground">{group.period}</span>
                    </div>
                    {group.description && (
                      <p className="text-sm mt-2">{group.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Educação Continuada e Treinamento */}
          <TrainingsSection trainings={trainings} />
        </div>
      </div>
    </section>
  );
};

export default Resume;