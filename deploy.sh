#!/bin/bash

echo "🚀 Preparando despliegue en Netlify..."

# Verificar que pnpm esté instalado
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm no está instalado. Instalando..."
    npm install -g pnpm
fi

# Instalar dependencias
echo "📦 Instalando dependencias..."
pnpm install

# Verificar tipos
echo "🔍 Verificando tipos..."
pnpm check

if [ $? -ne 0 ]; then
    echo "❌ Error en verificación de tipos"
    exit 1
fi

# Build
echo "🏗️  Construyendo proyecto..."
pnpm build

if [ $? -ne 0 ]; then
    echo "❌ Error en el build"
    exit 1
fi

echo "✅ Build completado exitosamente!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Sube tu código a GitHub:"
echo "   git add ."
echo "   git commit -m 'Ready for deployment'"
echo "   git push origin main"
echo ""
echo "2. Ve a https://app.netlify.com/"
echo "3. Click en 'Add new site' → 'Import an existing project'"
echo "4. Conecta tu repositorio de GitHub"
echo "5. Configura:"
echo "   - Build command: pnpm build"
echo "   - Publish directory: dist"
echo "   - Node version: 20"
echo ""
echo "O usa Netlify CLI:"
echo "   pnpm add -g netlify-cli"
echo "   netlify login"
echo "   netlify init"
echo "   netlify deploy --prod"
