# 💰 Finanzas Personales - Dinely

Aplicación web moderna de gestión financiera con IA, construida con React, TypeScript, Express y animaciones avanzadas con Framer Motion.

## ✨ Características

- 🎨 **Animaciones Llamativas**: Transiciones suaves, efectos hover, y animaciones de scroll
- 🌈 **Cursor Glow Effect**: Efecto de resplandor que sigue el cursor
- 📊 **Barra de Progreso**: Indicador visual del scroll de la página
- 🎭 **Componentes Animados**: Cards, botones y elementos con animaciones interactivas
- 🌙 **Modo Oscuro**: Soporte completo para tema oscuro
- 📱 **Responsive**: Diseño adaptable a todos los dispositivos
- ⚡ **Optimizado**: Construido con Vite para máxima velocidad

## 🚀 Instalación

```bash
pnpm install
```

## 📜 Scripts disponibles

```bash
# Desarrollo
pnpm dev              # Inicia el servidor fullstack en puerto 3000

# Build
pnpm build            # Construye el proyecto para producción (solo frontend)
pnpm build:full       # Construye frontend + backend

# Producción
pnpm start            # Inicia el servidor en modo producción

# Netlify
pnpm netlify:dev      # Desarrollo con Netlify CLI
pnpm netlify:build    # Build para Netlify

# Utilidades
pnpm check            # Verifica tipos con TypeScript
pnpm db:push          # Sincroniza el esquema de la base de datos
```

## 🎯 Ejecución

Para ejecutar el proyecto en desarrollo:

```bash
pnpm dev
```

El servidor estará disponible en **http://localhost:3000**

## 🚀 Despliegue en Netlify

Ver la guía completa en [DEPLOY.md](./DEPLOY.md)

### Quick Start:

```bash
# Opción 1: Desde GitHub (Recomendado)
git push origin main
# Luego conecta tu repo en netlify.com

# Configuración en Netlify:
# - Build command: pnpm build
# - Publish directory: dist/public
# - Node version: 20

# Opción 2: Con Netlify CLI
pnpm add -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### ⚠️ Importante

- El directorio de publicación es `dist/public` (no solo `dist`)
- El archivo `_redirects` está en `client/public/` y se copia automáticamente al build
- Asegúrate de usar Node 20 en Netlify

## 🎨 Animaciones Implementadas

- ✅ Navbar con animación de entrada y hover effects
- ✅ Hero section con elementos flotantes animados
- ✅ Cards de características con hover y rotación de iconos
- ✅ Pricing cards con efectos de elevación
- ✅ Botones con animaciones de escala y pulso
- ✅ Cursor glow effect personalizado
- ✅ Barra de progreso de scroll
- ✅ Transiciones suaves entre secciones
- ✅ Elementos flotantes con movimiento parallax
- ✅ Gradientes animados en backgrounds

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env` (opcional):

```env
PORT=3000
DATABASE_URL=postgresql://...
NODE_ENV=development
```

### Cambiar puerto

```bash
PORT=8080 pnpm dev
```

## 🛠️ Stack Tecnológico

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Animaciones**: Framer Motion
- **Backend**: Express, Node.js
- **Base de Datos**: PostgreSQL con Drizzle ORM
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Deploy**: Netlify

## 📁 Estructura del Proyecto

```
├── client/              # Frontend React
│   ├── src/
│   │   ├── components/  # Componentes reutilizables
│   │   ├── pages/       # Páginas
│   │   └── lib/         # Utilidades
├── server/              # Backend Express
├── netlify/             # Funciones serverless
│   └── functions/
├── shared/              # Código compartido
└── dist/                # Build de producción
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/amazing`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing`)
5. Abre un Pull Request

## 📄 Licencia

MIT
