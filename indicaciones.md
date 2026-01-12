# Indicaciones para desarrollar una aplicación web institucional  
**Universidad de América**

---

## 1) Principios obligatorios de identidad institucional

- Mantener **coherencia y unidad gráfica** en todo el sistema visual (online).
- Usar la marca (imagotipo) respetando **retícula y zona de seguridad**.
- Garantizar **contraste y legibilidad** en todos los fondos.
- Evitar fondos o imágenes que dificulten la visibilidad del logo.
- **No modificar** los colores institucionales oficiales (prohibido alterar tono, saturación o brillo).

---

## 2) Paleta cromática (para UI web)

### 2.1 Colores corporativos principales (no modificables)

- **Verde institucional (base/UI principal):** `#1A2403`  
  Uso: header, footer, navegación principal, fondos institucionales.

- **Verde limón (acento/UI activa):** `#C8FF01`  
  Uso: botones primarios, estados activos, indicadores, resaltados.

- **Amarillo institucional (CTA/énfasis):** `#FFCE00`  
  Uso: llamados a la acción, alertas positivas, elementos destacados.

- **Blanco (fondos/espacio negativo):** `#FFFFFF`  
  Uso: fondos principales, contenedores, secciones de lectura.

**Reglas clave:**
- La UI debe priorizar **verde + amarillo + blanco**.
- El verde limón es un **acento**, no un color base.
- El amarillo se reserva para **énfasis y CTA**.
- El blanco garantiza **claridad y legibilidad**.

---

### 2.2 Colores complementarios (uso controlado)

> Usar de forma secundaria, sin quitar protagonismo a los colores principales.

- `#00A4B5` → información, gráficas
- `#FF7900` → advertencias
- `#7223B7` → etiquetas, visualización de datos
- `#BBD55B` → estados positivos suaves
- `#63783A`, `#547634` → fondos alternos, capas
- `#A7A9AA` → bordes, separadores
- `#606060`, `#3D3D3F` → texto secundario y alto contraste

---

## 3) Tipografías institucionales

### 3.1 Tipografía de marca (logotipo)

- **Myriad Pro**
- Estilos de referencia:
  - Myriad Pro Bold
  - Myriad Pro Condensed
- Uso exclusivo para el **imagotipo y marca gráfica**.

> No usar Myriad Pro para textos de interfaz.

---

### 3.2 Tipografía corporativa (obligatoria en web)

- **Montserrat** (Sans Serif)
- Uso obligatorio en **toda la interfaz**:
  - Títulos
  - Subtítulos
  - Párrafos
  - Botones
  - Formularios
  - Componentes UI

**Pesos recomendados:**
- H1: ExtraBold / Bold  
- H2–H3: SemiBold  
- Texto base: Regular / Medium  
- Botones: SemiBold  
- Texto auxiliar: Light  

---

## 4) Uso del imagotipo y fondos en web

- Ubicar el imagotipo solo sobre fondos con **alto contraste**.
- Respetar siempre la **zona de seguridad**.
- No superponer el logo sobre fondos visualmente saturados.
- En banners con imagen:
  - Usar overlays
  - Reservar zonas limpias para el logo

**Recomendación UI:**
- Header con fondo `#1A2403`
- Logo en versión que garantice legibilidad (blanco o color institucional)

---

## 5) Tamaños mínimos e íconos

- Referencia para íconos/foto de perfil: **180 × 180 px**
- Preparar:
  - Favicon
  - App icon
  - Íconos responsivos (maskable)

Regla clave: **legibilidad primero**, incluso en tamaños pequeños.

---

## 6) Textos normativos (cuando aplique)

- Incluir textos legales institucionales en:
  - Sitio web principal
  - Landings oficiales
  - Aplicaciones institucionales formales

**Regla:**
- No alterar su redacción ni proporción visual.
- Mantener relación directa con el imagotipo.

---

## 7) Lineamientos UI/UX institucionales

### 7.1 Jerarquía visual
- Definir un **Design System** con tokens de color y tipografía.
- Componentes consistentes:
  - Botones
  - Cards
  - Alertas
  - Badges
  - Inputs

### 7.2 Accesibilidad y contraste
- Verificar contraste entre texto y fondo.
- Evitar texto en verde limón sobre blanco.
- Priorizar lectura y accesibilidad.

### 7.3 Uso responsable de colores
- Complementarios solo para:
  - Estados
  - Datos
  - Visualizaciones
- Nunca como color dominante del layout.

---

## 8) Checklist de calidad institucional (QA)

- [ ] Toda la interfaz usa **Montserrat**
- [ ] Colores principales sin modificación
- [ ] Logo con zona de seguridad respetada
- [ ] Logo con contraste adecuado
- [ ] Uso controlado de colores complementarios
- [ ] Botones con jerarquía clara (primario / secundario)
- [ ] Diseño responsive validado
- [ ] Íconos legibles en tamaños pequeños

---

## Objetivo final

Construir una aplicación web:
- Académica
- Moderna
- Sobria
- Clara
- Coherente con la identidad institucional
- Totalmente alineada con la marca Universidad de América