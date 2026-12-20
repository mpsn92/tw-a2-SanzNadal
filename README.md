# TW-A2 · Cuestionario interactivo tipo test

Aplicación web de cuestionarios tipo test sobre contenidos del módulo (Redes, Hardware y Sistemas Operativos), desarrollada con **Angular** (Standalone Components y Signals) y **Tailwind CSS v4**. Incluye selección de tema y número de preguntas, orden aleatorio, barra de progreso, temporizador por pregunta, corrección visual inmediata, pantalla de resultados con revisión de fallos e historial persistente en `localStorage`.

**Autor/a:** Mari Paz Sanz Nadal
**Asignatura:** Diseño de interfaces
**Curso:** DAW
**Código del ejercicio:** TW-A2

---

## Tecnologías utilizadas

- [Angular](https://angular.dev/) (Standalone Components, Router, Signals: `signal` y `computed`).
- [Tailwind CSS v4](https://tailwindcss.com/) integrado mediante PostCSS (`@tailwindcss/postcss`).
- TypeScript y HTML.
- Control de flujo moderno de Angular (`@if`, `@for`).
- `localStorage` para el historial de las últimas partidas.
- **Sin archivos CSS propios de componentes**: todo el diseño se maqueta con clases de utilidad de Tailwind.

---

## Requisitos previos

- **Node.js** en versión LTS (≥ 18) y **npm** instalados.
- **Angular CLI** instalado de forma global (`npm install -g @angular/cli`).
- Editor recomendado: Visual Studio Code.
- Git configurado y cuenta en GitHub o GitLab.

---

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/[tu-usuario]/tw-a2-[apellido].git
   cd tw-a2-[apellido]
   ```

2. Instala las dependencias:

```
bash
npm install
```

3. Arranca el servidor de desarrollo:

**bash**

```
ng serve -o
```

4. Genera la build de producción:

**bash**

```
ng build
```

tw-a2-[apellido]/
├── src/
│ ├── app/
│ │ ├── data/
│ │ │ └── questions.json
│ │ ├── pages/
│ │ │ ├── home/
│ │ │ ├── quiz/
│ │ │ └── results/
│ │ ├── services/
│ │ │ └── quiz.service.ts
│ │ ├── app.routes.ts
│ │ ├── app.ts
│ │ └── app.html
│ ├── styles.css
│ └── index.html
├── .postcssrc.json
├── angular.json
├── package.json
└── README.md
