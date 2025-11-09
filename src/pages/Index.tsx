/**
 * Página Principal (Index)
 * 
 * Esta é a página principal do portfólio que compõe toda a estrutura da aplicação.
 * Utiliza um layout de página única (SPA - Single Page Application) onde todos os
 * componentes são renderizados em sequência vertical.
 * 
 * Estrutura:
 * - Header: Navegação fixa no topo da página
 * - Hero: Seção inicial com imagem de fundo e animação de texto
 * - About: Apresentação pessoal e áreas de atuação
 * - Portfolio: Seção com abas/navegação para diferentes tipos de trabalho
 * - Resume: Currículo acadêmico e profissional
 * - Contact: Formulário de contato e links de redes sociais
 * - Footer: Rodapé com informações e links adicionais
 */

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Cabeçalho com navegação */}
      <Header />
      
      {/* Conteúdo principal da página */}
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Resume />
        <Contact />
      </main>
      
      {/* Rodapé */}
      <Footer />
    </div>
  );
};

export default Index;
