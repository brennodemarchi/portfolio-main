/**
 * Componente Raiz da Aplicação (App)
 * 
 * Este é o componente principal que configura toda a aplicação React.
 * Aqui são definidos os provedores de contexto e configurações globais.
 * 
 * Provedores configurados:
 * - QueryClientProvider: Gerencia cache e requisições assíncronas (React Query)
 * - ThemeProvider: Gerencia tema claro/escuro da aplicação (next-themes)
 * - TooltipProvider: Fornece contexto para tooltips globalmente
 * - BrowserRouter: Gerencia o sistema de rotas da aplicação
 * 
 * Componentes de UI globais:
 * - Toaster: Sistema de notificações toast (shadcn/ui)
 * - Sonner: Sistema alternativo de notificações (sonner)
 */

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Configuração do React Query para gerenciamento de estado e cache
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    {/* Provedor de tema (dark/light mode) */}
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        {/* Sistemas de notificação toast */}
        <Toaster />
        <Sonner />
        
        {/* Configuração de rotas da aplicação */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADICIONE TODAS AS ROTAS CUSTOMIZADAS ACIMA DA ROTA CORINGA "*" */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
