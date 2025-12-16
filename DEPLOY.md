# 🚀 Guía de Despliegue en Netlify

## Opción 1: Despliegue desde GitHub (Recomendado)

### 1. Sube tu código a GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### 2. Conecta con Netlify

1. Ve a [Netlify](https://app.netlify.com/)
2. Click en "Add new site" → "Import an existing project"
3. Selecciona GitHub y autoriza
4. Elige tu repositorio
5. Configura el build:
   - **Build command**: `pnpm build`
   - **Publish directory**: `dist`
   - **Node version**: `20`

### 3. Variables de Entorno (si las necesitas)

En Netlify Dashboard → Site settings → Environment variables:

```
NODE_VERSION=20
DATABASE_URL=tu_database_url
```

### 4. Deploy!

Click en "Deploy site" y espera unos minutos.

---

## Opción 2: Despliegue con Netlify CLI

### 1. Instala Netlify CLI

```bash
pnpm add -g netlify-cli
```

### 2. Login en Netlify

```bash
netlify login
```

### 3. Inicializa el proyecto

```bash
netlify init
```

Sigue las instrucciones:
- Create & configure a new site
- Team: Selecciona tu equipo
- Site name: nombre-de-tu-sitio
- Build command: `pnpm build`
- Directory to deploy: `dist`

### 4. Deploy

```bash
# Deploy de prueba
netlify deploy

# Deploy a producción
netlify deploy --prod
```

---

## Opción 3: Drag & Drop

### 1. Build local

```bash
pnpm build
```

### 2. Deploy manual

1. Ve a [Netlify Drop](https://app.netlify.com/drop)
2. Arrastra la carpeta `dist` a la página
3. ¡Listo!

---

## 🔧 Configuración Adicional

### Custom Domain

1. Netlify Dashboard → Domain settings
2. Add custom domain
3. Sigue las instrucciones para configurar DNS

### HTTPS

Netlify proporciona HTTPS automático con Let's Encrypt.

### Continuous Deployment

Cada push a `main` desplegará automáticamente si usaste la Opción 1.

---

## 📊 Optimizaciones Aplicadas

✅ Vite build optimizado
✅ Code splitting automático
✅ Assets con cache inmutable
✅ Headers de seguridad configurados
✅ Redirects para SPA
✅ Compresión gzip automática

---

## 🐛 Troubleshooting

### Error: "Build failed"

Verifica que:
- Node version sea 20
- pnpm esté instalado
- Todas las dependencias estén en package.json

### Error: "Page not found"

Verifica que:
- `netlify.toml` tenga los redirects correctos
- Publish directory sea `dist`

### Error: "API not working"

Las funciones serverless están en `netlify/functions/api.ts`.
Accede a ellas en: `https://tu-sitio.netlify.app/api/health`

---

## 📝 Comandos Útiles

```bash
# Ver logs del deploy
netlify logs

# Abrir el sitio en el navegador
netlify open

# Ver el dashboard
netlify open:admin

# Rollback a un deploy anterior
netlify rollback
```

---

## 🎉 ¡Tu sitio está listo!

URL de ejemplo: `https://tu-sitio.netlify.app`

Para más información: [Netlify Docs](https://docs.netlify.com/)
