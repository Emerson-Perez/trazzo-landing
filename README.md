# Trazzo — Landing Page

Landing page profesional construida con **Next.js 14**, **TypeScript** y **Tailwind CSS**.

## 📁 Estructura del proyecto

```
landing-page/
├── app/
│   ├── globals.css        # Estilos globales + fuentes
│   ├── layout.tsx         # Layout raíz (metadata, fuentes)
│   └── page.tsx           # Página principal (ensambla secciones)
├── components/
│   ├── Navbar.tsx         # Navegación fija con scroll suave
│   ├── Hero.tsx           # Sección de inicio con collage de imágenes
│   ├── About.tsx          # Sección Nosotros + valores
│   ├── Projects.tsx       # Grid de proyectos (6 cards)
│   ├── MissionVision.tsx  # Misión y Visión con fondo oscuro
│   ├── Contact.tsx        # Formulario de contacto con validación
│   └── Footer.tsx         # Footer con redes sociales + newsletter
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## 🛠️ Tecnologías

- **Next.js 14** — App Router
- **TypeScript** — Tipado estático
- **Tailwind CSS** — Utilidades de estilo
- **Lucide React** — Iconos
- **Google Fonts** — Playfair Display + DM Sans

## ✨ Secciones incluidas

| Sección | ID | Descripción |
|---|---|---|
| Inicio | `#inicio` | Hero con collage, stats y CTA |
| Nosotros | `#nosotros` | Equipo, valores, foto |
| Proyectos | `#proyectos` | 6 cards con hover effects |
| Misión & Visión | `#mision` | Fondo oscuro con citas y métricas |
| Contacto | `#contacto` | Formulario con validación en tiempo real |
| Footer | — | Redes sociales, newsletter, mapa |

## 📱 Formulario de contacto

Campos incluidos:
- **Nombre** — requerido
- **Apellidos** — requerido  
- **Teléfono** — requerido
- **Correo electrónico** — requerido + validación de formato
- **Mensaje** — requerido

## 🎨 Personalización

Modifica las variables CSS en `app/globals.css` para cambiar colores:

```css
:root {
  --color-accent: #16a34a;  /* Color principal (verde) */
  --color-bg: #fafaf9;      /* Fondo general */
  --color-text: #1c1917;    /* Texto principal */
}
```

Cambia las fuentes en `tailwind.config.js` o importa otras en `globals.css`.
