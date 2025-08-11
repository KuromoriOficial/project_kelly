# 🚀 Formatador de Email - Guia de Instalação

## 📋 Requisitos
- **Node.js** 18+ 
- **npm** ou **yarn**

## 🛠️ Como Instalar na Sua Máquina

### 1️⃣ Criar o Projeto React

```bash
npx create-react-app formatador-email
cd formatador-email
```

### 2️⃣ Instalar Dependências

```bash
# Dependências principais
npm install axios react-router-dom

# Shadcn/ui e dependências de UI
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip

# Utilitários e ícones
npm install class-variance-authority clsx cmdk date-fns embla-carousel-react input-otp lucide-react next-themes react-day-picker react-hook-form react-resizable-panels sonner tailwind-merge tailwindcss-animate vaul zod

# Tailwind CSS
npm install -D tailwindcss postcss autoprefixer @craco/craco
npx tailwindcss init -p
```

### 3️⃣ Configurar Tailwind CSS

**Substitua o conteúdo do `tailwind.config.js`:**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
        extend: {
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                colors: {
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        }
                },
                keyframes: {
                        'accordion-down': {
                                from: {
                                        height: '0'
                                },
                                to: {
                                        height: 'var(--radix-accordion-content-height)'
                                }
                        },
                        'accordion-up': {
                                from: {
                                        height: 'var(--radix-accordion-content-height)'
                                },
                                to: {
                                        height: '0'
                                }
                        }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out'
                }
        }
  },
  plugins: [require("tailwindcss-animate")],
};
```

### 4️⃣ Configurar CRACO (para usar Tailwind)

**Crie o arquivo `craco.config.js` na raiz:**

```javascript
module.exports = {
  style: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
}
```

### 5️⃣ Estrutura de Pastas

Crie a seguinte estrutura dentro de `/src`:

```
src/
├── components/
│   ├── ui/           # (Você precisa criar os componentes shadcn/ui)
│   └── EmailFormatter.jsx
├── data/
│   └── mock.js
├── hooks/
│   └── use-toast.js
├── App.js
└── index.css
```

### 6️⃣ Arquivos Necessários

Você precisará criar todos os arquivos que listei acima. Os mais importantes são:

1. **src/index.css** - (substitua o conteúdo)
2. **src/App.js** - (substitua o conteúdo)
3. **src/components/EmailFormatter.jsx** - (arquivo principal)
4. **src/data/mock.js** - (templates de exemplo)
5. **src/hooks/use-toast.js** - (sistema de notificações)

### 7️⃣ Componentes Shadcn/ui

Você precisa criar manualmente os seguintes componentes em `src/components/ui/`:
- `button.jsx`
- `card.jsx`
- `input.jsx`
- `label.jsx`
- `textarea.jsx`
- `select.jsx`
- `badge.jsx`
- `toast.jsx`
- `toaster.jsx`

### 8️⃣ Executar o Projeto

```bash
# Modifique o package.json para usar craco
# scripts:
#   "start": "craco start",
#   "build": "craco build",
#   "test": "craco test"

npm start
```

## 🎯 Recursos Implementados

✅ **Formatação automática** - Texto se atualiza conforme você digita
✅ **Atalhos de teclado**:
- **1** - Foca no campo nome
- **2** - Seleciona masculino  
- **3** - Seleciona feminino
- **0** - Copia o email
- **Ctrl+D** - Baixa arquivo

✅ **Templates de exemplo** predefinidos
✅ **Função copiar** com fallback para navegadores antigos
✅ **Função baixar** arquivo de texto
✅ **Interface responsiva** com Tailwind CSS

## 🚨 Atenção

Este projeto usa **Shadcn/ui** que requer configuração manual dos componentes. Se preferir uma alternativa mais simples, posso criar uma versão usando apenas **Tailwind CSS puro** sem os componentes Shadcn/ui.

## 📞 Suporte

Se encontrar dificuldades na instalação, posso criar uma versão simplificada ou ajudar com configurações específicas!