# Carrera Vivamus-Merco 2027

Página web oficial de la Carrera Vivamus-Merco, la carrera más animada de México. Una carrera de Superación Juvenil ABP.

**Edición 16 · Domingo 31 de octubre de 2027 · Plaza Zaragoza, Monterrey · 5K y 10K**

## Identidad gráfica

El sitio usa la identidad gráfica de Vivamus 2026, construida sobre la de Superación Juvenil:

| Color | HEX | Uso |
|---|---|---|
| Azul Noche | `#0B2545` | Base (compartido con SJ) |
| Verde Fuerza | `#8DC63F` | Nuestra gente y Merco |
| Azul Superación | `#1556C9` | Secundario (compartido con SJ) |
| Naranja Impulso | `#E07800` | Solo acciones: Inscríbete, Dona |
| Verde Bruma | `#EEF6E2` | Fondos claros |
| Verde Profundo | `#3E7B1F` | Texto verde sobre blanco |

- Tipografía: Plus Jakarta Sans; titulares en ExtraBold itálica.
- Elemento gráfico: los carriles (naranja → azul → verde, 20°, siempre de borde a borde).

## Estructura

```
src/
├── content.js     # Todo el contenido: fechas, precios, enlaces, preguntas, contacto
├── App.jsx        # Encabezado, pestañas (#carrera, #contacto…) y pie de página
├── sections.jsx   # Secciones: portada, causa, galería, carrera, con causa, voluntarios, aliados, preguntas
├── Contacto.jsx   # Formulario "Escríbenos"
└── index.css      # Estilos y colores de la identidad
public/img/        # Fotos de la edición 2026 y logos
```

### Abrir inscripciones

En `src/content.js`, cambia `inscripcionesAbiertas: false` a `true`. Todos los botones "Próximamente" se convierten en "Inscríbete" con el enlace de `LINKS.inscripcion`.

### Formulario de contacto

No hay backend: al enviar, se abre el correo de la persona con el mensaje listo para `carrera@superacionjuvenil.org`. Para recibirlo directo, conecta `handleSubmit` en `Contacto.jsx` a un servicio de formularios.

## Desarrollo

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build
pnpm lint
```

## Contacto

- carrera@superacionjuvenil.org · 81 2429 6198
- Loma Redonda #1517, Col. Loma Larga, Monterrey, N. L., C.P. 64710
