/**
 * Ponto de Entrada da Aplicação (main.tsx)
 * 
 * Este é o arquivo de inicialização da aplicação React.
 * É responsável por:
 * 1. Selecionar o elemento raiz do DOM (#root no index.html)
 * 2. Criar a raiz React neste elemento
 * 3. Renderizar o componente App principal
 * 4. Importar estilos globais (index.css)
 */

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Cria a raiz React e renderiza a aplicação
createRoot(document.getElementById("root")!).render(<App />);
