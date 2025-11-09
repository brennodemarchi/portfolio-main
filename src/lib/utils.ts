/**
 * Utilitários de Classe CSS (utils.ts)
 * 
 * Este arquivo contém funções utilitárias para manipulação de classes CSS.
 * 
 * Função cn (class names):
 * - Combina a biblioteca clsx para composição de classes condicionais
 * - Com twMerge do tailwind-merge para resolver conflitos de classes Tailwind
 * - Útil para componentes que precisam mesclar classes personalizadas com classes base
 * 
 * Exemplo de uso:
 * cn("px-4 py-2", condition && "bg-blue-500", "px-6") 
 * // Resultado: "py-2 bg-blue-500 px-6" (px-6 sobrescreve px-4)
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina múltiplas classes CSS, resolvendo conflitos do Tailwind
 * @param inputs - Classes CSS a serem combinadas
 * @returns String com classes mescladas
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
