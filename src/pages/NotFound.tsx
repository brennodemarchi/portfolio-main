/**
 * Página 404 - Não Encontrado (NotFound)
 * 
 * Esta página é exibida quando o usuário tenta acessar uma rota que não existe.
 * 
 * Funcionalidades:
 * - Detecta a rota inválida através do useLocation do React Router
 * - Registra erro no console para debugging (useEffect)
 * - Exibe mensagem amigável ao usuário
 * - Fornece link para retornar à página inicial
 * 
 * Nota: Esta página é renderizada pela rota coringa "*" no App.tsx
 */

import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  // Registra no console quando um usuário acessa uma rota inexistente
  useEffect(() => {
    console.error("Erro 404: Usuário tentou acessar rota inexistente:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Ops! Página não encontrada</p>
        <a href="/" className="text-blue-500 underline hover:text-blue-700">
          Retornar à Página Inicial
        </a>
      </div>
    </div>
  );
};

export default NotFound;
