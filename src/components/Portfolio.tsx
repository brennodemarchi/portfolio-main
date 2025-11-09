import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ResearchProjects from "@/components/ResearchProjects";
import Research from "@/components/Research";
import Audiovisual from "@/components/Audiovisual";
import Photography from "@/components/Photography";
import TalksConferences from "@/components/TalksConferences";
import EducationalActions from "@/components/EducationalActions";
import Programming from "@/components/Programming";
import { cn } from "@/lib/utils";

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("publicacoes");

  const tabs = [
    { id: "publicacoes", label: "Publicações" },
    { id: "pesquisas", label: "Pesquisas" },
    { id: "audiovisual", label: "Audiovisual" },
    { id: "fotografias", label: "Fotografias" },
    { id: "palestras", label: "Palestras e Conferências" },
    { id: "educativas", label: "Ações Educativas" },
    { id: "programacao", label: "Programação" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "publicacoes",
        "pesquisas",
        "audiovisual",
        "fotografias",
        "palestras",
        "educativas",
        "programacao"
      ];

      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTab = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 150;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setActiveTab(id);
    }
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4">
              Portfólio
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Uma seleção de trabalhos que exploram as fronteiras entre pesquisa antropológica
              e expressão artística multimídia.
            </p>
          </div>

          <div className="sticky top-16 z-40 mb-8 bg-background/95 backdrop-blur-md border-b border-border shadow-md animate-fade-in">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => scrollToTab(tab.id)}
                    className={cn(
                      "px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300",
                      activeTab === tab.id 
                        ? "bg-primary text-primary-foreground shadow-md scale-105" 
                        : "bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary hover:scale-105"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div id="publicacoes" className="scroll-mt-24">
              <Research />
            </div>

            <div id="pesquisas" className="scroll-mt-24">
              <ResearchProjects />
            </div>

            <div id="audiovisual" className="scroll-mt-24">
              <Audiovisual />
            </div>

            <div id="fotografias" className="scroll-mt-24">
              <Photography />
            </div>

            <div id="palestras" className="scroll-mt-24">
              <TalksConferences />
            </div>

            <div id="educativas" className="scroll-mt-24">
              <EducationalActions />
            </div>

            <div id="programacao" className="scroll-mt-24">
              <Programming />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
