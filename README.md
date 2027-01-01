# Club Ciclista Bidebieta

Sitio web oficial del Club Ciclista Bidebieta - Basauri, Bizkaia

## Migración desde WordPress a GitHub Pages

Este sitio ha sido migrado desde WordPress a GitHub Pages para:
- Reducir costes de hosting
- Simplificar el mantenimiento
- Mejorar el rendimiento
- Facilitar las actualizaciones

## Características

✅ **Multiidioma:** Castellano y euskera con una URL propia para cada idioma
✅ **Responsive:** Funciona en móvil, tablet y desktop
✅ **Rápido:** Sitio estático optimizado
✅ **Gratis:** Hosting en GitHub Pages
✅ **SEO Optimizado:** Meta tags, structured data, sitemap y robots.txt

## Configuración de GitHub Pages

### 1. Crear repositorio en GitHub
- Ve a https://github.com/new
- Nombre del repositorio: `clubciclistabidebieta.github.io` (o cualquier nombre)
- Marca como público
- Crea el repositorio

### 2. Subir archivos
```bash
cd clubciclistabidebieta
git init
git add .
git commit -m "Migración inicial desde WordPress"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/clubciclistabidebieta.github.io.git
git push -u origin main
```

### 3. Activar GitHub Pages
- Ve a Settings > Pages en tu repositorio
- En "Source" selecciona "Deploy from a branch"
- En "Branch" selecciona "main" y carpeta "/ (root)"
- Guarda los cambios

### 4. Configurar Google Analytics

1. **Crear cuenta en Google Analytics:**
   - Ve a https://analytics.google.com
   - Crea una cuenta y propiedad
   - Selecciona "Web" como plataforma
   - Copia tu ID de medición (formato: G-XXXXXXXXXX)

2. **Actualizar el sitio:**
   - Añade este bloque dentro de `<head>` en `index.html` y `eu/index.html`, con tu ID real:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
       window.dataLayer = window.dataLayer || [];
       function gtag() { dataLayer.push(arguments); }
       gtag('js', new Date());
       gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

3. **Métricas disponibles:**
   - Visitas totales y únicas
   - Páginas más visitadas
   - Tiempo en el sitio
   - Ubicación geográfica de visitantes
   - Dispositivos utilizados (móvil/desktop)
   - Idioma preferido de usuarios

### 5. Configurar dominio personalizado

#### En GitHub:
- Ve a Settings > Pages
- En "Custom domain" escribe: `www.clubciclistabidebieta.com`
- Marca "Enforce HTTPS" (después de configurar DNS)

#### En tu proveedor de dominio:
Añade estos registros DNS:

**Para www.clubciclistabidebieta.com:**
```
Tipo: CNAME
Nombre: www
Valor: TU_USUARIO.github.io
```

**Para clubciclistabidebieta.com (apex):**
```
Tipo: A
Nombre: @
Valor: 185.199.108.153

Tipo: A
Nombre: @
Valor: 185.199.109.153

Tipo: A
Nombre: @
Valor: 185.199.110.153

Tipo: A
Nombre: @
Valor: 185.199.111.153
```

## Estructura del sitio

```
clubciclistabidebieta/
├── index.html          # Portada en castellano
├── eu/index.html       # Portada en euskera
├── style.css           # Estilos
├── menu.js             # Navegación móvil
├── salidas.js          # Próxima salida con fecha en Google Sheets
├── tiempo.js           # Previsión por horas de Open-Meteo para Urbi
├── maillot.webp        # Equipación de la temporada
├── bidebieta.jpg       # Foto del archivo del club para compartir
├── ciclismo-bizkaia.webp # Portada de escritorio
├── ciclismo-movil.webp # Portada móvil
├── 404.html           # Página de error
├── CNAME              # Configuración de dominio
├── robots.txt         # Instrucciones para buscadores
├── sitemap.xml        # Mapa del sitio para SEO
└── README.md          # Este archivo
```

## Sistema Multiidioma

Castellano en `/` y euskera en `/eu/`. El selector enlaza a cada portada. Ambas páginas declaran sus URL canónicas y sus alternativas mediante `hreflang`.

## Mantenimiento

Para actualizar el contenido:
1. Actualiza el contenido en `index.html` y su traducción en `eu/index.html`.
2. Al abrir una temporada, revisa el año en `salidas.js` y los enlaces del calendario y del concurso de kilómetros en ambas portadas. Comprueba que los enlaces se puedan abrir sin iniciar sesión.
3. Haz commit y push a GitHub
4. Los cambios se reflejarán automáticamente en minutos

## Próxima salida

`salidas.js` toma el enlace de `#salidas` y consulta solo las columnas A a F de la pestaña de los domingos cada 15 minutos. Usa el número, fecha (7-feb), hora (9:00), kilómetros, desnivel en metros y recorrido. Los dobles asteriscos marcan el avituallamiento. Para una segunda salida el mismo día se pueden dejar vacías las dos primeras celdas.

La selección se revisa cada minuto en hora de Basauri. Las rutas de los sábados sin fecha se consultan aparte. Si falla la consulta, queda disponible el enlace a la hoja.

## Contenido migrado

✅ Página de inicio (bilingüe)
✅ Información de salidas (bilingüe)
✅ Información de temporada 2027
✅ Reglamento interno completo (bilingüe)
✅ Concurso de kilómetros (bilingüe)
✅ Patrocinadores
✅ Ubicación de salida
✅ Diseño responsive
✅ Selector de idioma ES/EU

## Ventajas sobre WordPress

- **Coste:** Gratis (vs hosting WordPress)
- **Velocidad:** Sitio estático ultra-rápido
- **Seguridad:** Sin vulnerabilidades de plugins
- **Mantenimiento:** Sin actualizaciones de WordPress/plugins
- **Simplicidad:** Solo HTML/CSS/JS, fácil de editar
- **Métricas:** Compatible con Google Analytics sin plugins

## Soporte

Para dudas sobre el sitio, contacta con la junta directiva del club.

