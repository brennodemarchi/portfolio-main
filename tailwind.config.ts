/**
 * Configuração do Tailwind CSS
 * 
 * Este arquivo define as configurações do Tailwind CSS para o projeto.
 * 
 * Principais configurações:
 * - darkMode: Ativa modo escuro baseado na classe "dark" no HTML
 * - content: Define onde o Tailwind deve procurar por classes CSS
 * - theme.extend: Extensões do tema padrão (cores, fontes, animações, etc.)
 * - plugins: Plugins adicionais do Tailwind
 * 
 * IMPORTANTE: As cores são definidas usando variáveis CSS HSL do index.css
 * Todas as cores do sistema devem usar formato HSL para consistência.
 */

import type { Config } from "tailwindcss";

export default {
  // Modo escuro baseado em classe CSS
  darkMode: ["class"],
  
  // Arquivos onde o Tailwind deve procurar por classes
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    // Configuração de container responsivo
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Fontes personalizadas definidas no index.html
      fontFamily: {
        sans: ['Inter', 'sans-serif'],      // Fonte padrão para texto
        serif: ['Cormorant', 'serif'],      // Fonte para títulos e destaques
      },
      
      // Sistema de cores usando variáveis CSS HSL do index.css
      // NUNCA use cores diretas como 'text-white' ou 'bg-black'
      // SEMPRE use tokens semânticos como 'text-foreground' ou 'bg-background'
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      
      // Raios de borda responsivos baseados na variável --radius
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      
      // Animações personalizadas para componentes interativos
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      
      // Classes de animação que podem ser usadas nos componentes
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  
  // Plugins do Tailwind CSS
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
