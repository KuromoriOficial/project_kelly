#!/bin/bash

# Script para baixar todos os arquivos do Formatador de Email

echo "🚀 Copiando arquivos do Formatador de Email..."

# Criar estrutura de pastas
mkdir -p formatador-email/src/{components/ui,data,hooks}
mkdir -p formatador-email/public

echo "📁 Estrutura de pastas criada!"

# Copiar arquivos principais
cp /app/frontend/src/App.js formatador-email/src/
cp /app/frontend/src/index.css formatador-email/src/
cp /app/frontend/src/components/EmailFormatter.jsx formatador-email/src/components/
cp /app/frontend/src/data/mock.js formatador-email/src/data/
cp /app/frontend/src/hooks/use-toast.js formatador-email/src/hooks/

echo "📄 Arquivos principais copiados!"

# Copiar componentes UI
cp -r /app/frontend/src/components/ui/* formatador-email/src/components/ui/

echo "🎨 Componentes UI copiados!"

# Copiar arquivos de configuração
cp /app/frontend/package.json formatador-email/
cp /app/frontend/tailwind.config.js formatador-email/

echo "⚙️ Arquivos de configuração copiados!"

# Criar arquivo craco.config.js
cat > formatador-email/craco.config.js << 'EOF'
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
EOF

# Criar README
cat > formatador-email/README.md << 'EOF'
# 🚀 Formatador de Email

Sistema para formatação rápida de emails com tratamento personalizado por gênero.

## ✨ Funcionalidades

- 📝 Formatação automática de emails
- ⚡ Atalhos de teclado para velocidade:
  - **1** - Focar no campo nome
  - **2** - Selecionar masculino
  - **3** - Selecionar feminino  
  - **0** - Copiar email
  - **Ctrl+D** - Baixar arquivo
- 📋 Templates predefinidos
- 💾 Download em arquivo .txt
- 📱 Interface responsiva

## 🛠️ Como usar

```bash
# Instalar dependências
npm install

# Executar o projeto
npm start
```

## 🎯 Como funciona

1. Cole ou digite seu email
2. Use `{NOME}` onde quer inserir o nome
3. Use `senhor{a}` para tratamento por gênero
4. Preencha nome e selecione gênero
5. Email é formatado automaticamente!

## ⌨️ Atalhos

| Tecla | Função |
|-------|--------|
| 1 | Focar campo nome |
| 2 | Gênero masculino |
| 3 | Gênero feminino |
| 0 | Copiar email |
| Ctrl+D | Baixar arquivo |
EOF

echo "📚 README criado!"

# Modificar package.json para usar craco
cat > formatador-email/package.json << 'EOF'
{
  "name": "formatador-email",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@hookform/resolvers": "^5.0.1",
    "@radix-ui/react-accordion": "^1.2.8",
    "@radix-ui/react-alert-dialog": "^1.1.11",
    "@radix-ui/react-aspect-ratio": "^1.1.4",
    "@radix-ui/react-avatar": "^1.1.7",
    "@radix-ui/react-checkbox": "^1.2.3",
    "@radix-ui/react-collapsible": "^1.1.8",
    "@radix-ui/react-context-menu": "^2.2.12",
    "@radix-ui/react-dialog": "^1.1.11",
    "@radix-ui/react-dropdown-menu": "^2.1.12",
    "@radix-ui/react-hover-card": "^1.1.11",
    "@radix-ui/react-label": "^2.1.4",
    "@radix-ui/react-menubar": "^1.1.12",
    "@radix-ui/react-navigation-menu": "^1.2.10",
    "@radix-ui/react-popover": "^1.1.11",
    "@radix-ui/react-progress": "^1.1.4",
    "@radix-ui/react-radio-group": "^1.3.4",
    "@radix-ui/react-scroll-area": "^1.2.6",
    "@radix-ui/react-select": "^2.2.2",
    "@radix-ui/react-separator": "^1.1.4",
    "@radix-ui/react-slider": "^1.3.2",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-switch": "^1.2.2",
    "@radix-ui/react-tabs": "^1.1.9",
    "@radix-ui/react-toast": "^1.2.11",
    "@radix-ui/react-toggle": "^1.1.6",
    "@radix-ui/react-toggle-group": "^1.1.7",
    "@radix-ui/react-tooltip": "^1.2.4",
    "axios": "^1.8.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "cra-template": "1.2.0",
    "date-fns": "^4.1.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.507.0",
    "next-themes": "^0.4.6",
    "react": "^19.0.0",
    "react-day-picker": "8.10.1",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.56.2",
    "react-resizable-panels": "^3.0.1",
    "react-router-dom": "^7.5.1",
    "react-scripts": "5.0.1",
    "sonner": "^2.0.3",
    "tailwind-merge": "^3.2.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^1.1.2",
    "zod": "^3.24.4"
  },
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test"
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "devDependencies": {
    "@craco/craco": "^7.1.0",
    "@eslint/js": "9.23.0",
    "autoprefixer": "^10.4.20",
    "eslint": "9.23.0",
    "eslint-plugin-import": "2.31.0",
    "eslint-plugin-jsx-a11y": "6.10.2",
    "eslint-plugin-react": "7.37.4",
    "globals": "15.15.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17"
  }
}
EOF

echo "📦 package.json configurado!"

# Instruções finais
cat > formatador-email/INSTRUCOES.txt << 'EOF'
🚀 FORMATADOR DE EMAIL - INSTRUÇÕES DE INSTALAÇÃO

1️⃣ Abra o terminal na pasta 'formatador-email'

2️⃣ Execute os comandos:
   npm install
   npm start

3️⃣ O projeto abrirá em: http://localhost:3000

⚡ ATALHOS DE VELOCIDADE:
• Tecla 1 = Focar nome
• Tecla 2 = Masculino  
• Tecla 3 = Feminino
• Tecla 0 = Copiar
• Ctrl+D = Baixar arquivo

✨ COMO USAR:
1. Digite seu email
2. Use {NOME} onde quer inserir o nome
3. Use senhor{a} para tratamento por gênero
4. Preencha nome e gênero
5. Email é formatado automaticamente!

📁 Todos os arquivos estão prontos para usar!
EOF

echo "📋 Instruções criadas!"

# Criar arquivo zip para download fácil
cd formatador-email
zip -r ../formatador-email.zip . > /dev/null 2>&1
cd ..

echo "🎉 ✅ PRONTO!"
echo ""
echo "📁 Pasta criada: formatador-email/"
echo "📦 Arquivo ZIP: formatador-email.zip"
echo ""
echo "🚀 Para usar:"
echo "   1. Entre na pasta: cd formatador-email"
echo "   2. Instale: npm install"
echo "   3. Execute: npm start"
echo ""
echo "⚡ Atalhos de velocidade disponíveis:"
echo "   • Tecla 1 = Focar nome"
echo "   • Tecla 2 = Masculino"
echo "   • Tecla 3 = Feminino"  
echo "   • Tecla 0 = Copiar email"
echo "   • Ctrl+D = Baixar arquivo"