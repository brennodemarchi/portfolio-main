const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-8">
              Sobre
            </h2>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p className="text-xl font-medium text-foreground">
                Olá, eu me chamo Brenno Brandalise Demarchi, que bom te ver por aqui!
              </p>
              <p className="italic text-foreground/90">
                Isto não é um currículo, apesar de ser.
              </p>
              <p>
                Sou um antropólogo e artista multimídia brasileiro, radicado em São Paulo. Meu percurso é marcado por uma inquietação que me leva a perambular, experimentar e buscar compreender diferentes temas, técnicas e perspectivas de maneira indisciplinar, partindo das ciências humanas e sociais para atravessar e dialogar com outros campos de saber.
              </p>
              <p>
                É a partir dessa mescla, estando atento aos detalhes e aberto à novas possibilidades de aprendizado com diferentes seres (humanos e não-humanos), experimento variadas linguagens e expressões artísticas através do senso crítico e da alteridade.
              </p>
            </div>
          </div>

          {/* Skills/Expertise */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 animate-slide-up">
            <div>
              <h3 className="text-xl font-serif font-semibold mb-4">Áreas de Pesquisa</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>• Antropologia Visual</li>
                <li>• Etnografia Urbana</li>
                <li>• Estudos Culturais</li>
                <li>• Patrimônio Imaterial</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-serif font-semibold mb-4">Práticas Artísticas</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>• Fotografia Documental</li>
                <li>• Vídeo Arte</li>
                <li>• Instalações Multimídia</li>
                <li>• Arte Sonora</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
