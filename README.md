# Frame Inspector

Frame Inspector is a Figma plugin that analyzes selected frames and extracts structural and layout information.

The project uses a modern frontend stack for the UI while keeping the Figma plugin logic isolated and strongly typed.

---

## 🚀 Tech Stack

- React 19
- TypeScript 5
- Vite 7 (UI bundling & dev server)
- esbuild (Figma main thread bundling)
- Figma Plugin API
- ESLint 9

---

## 🏗 Architecture

Figma plugins operate in two isolated environments:

### 1. Main Thread (Plugin Logic)

- Runs inside Figma’s plugin sandbox
- Has access to the `figma` global API
- Handles document interaction and data extraction
- Bundled with esbuild

**Entry file**

```
src/main/index.ts
```

Type declarations:

```
src/main/global.d.ts
```

---

### 2. UI (React Application)

- Rendered inside a Figma iframe
- Built with React 19
- Communicates with the main thread via `postMessage`
- Bundled using Vite

**Entry file**

```
src/ui/main.tsx
```

---

## 📁 Project Structure

```
src
├── main
│   ├── index.ts              # Figma plugin main thread (Figma API logic)
│   └── global.d.ts           # Figma plugin global type declarations
│
└── ui
    ├── features              # Feature-based UI organization
    │   ├── selection         # Frame selection & inspection
    │   ├── export            # Data export functionality
    │   └── settings          # Plugin configuration
    │
    ├── components            # Shared UI primitives (optional)
    │
    ├── App.tsx               # Root UI component
    └── main.tsx              # React entry point
```

The UI follows a feature-based architecture.

Each feature encapsulates its own components, hooks, and types to keep responsibilities isolated and scalable.  
Shared reusable UI primitives live in `ui/components`.

---

## 🛠 Development

Install dependencies:

```
npm install
```

Run the UI development server:

```
npm run dev
```

Build the plugin:

```
npm run build
```

### Build Scripts

- `build:ui` → Vite bundles the React UI
- `build:main` → esbuild bundles the Figma main thread
- `build` → runs both steps sequentially

After building, load the plugin in Figma using `manifest.json`.

---

## 📦 Output

The build process generates:

- A bundled UI (single-file build for Figma)
- `dist/main.js` for the plugin main thread

---

## 🎯 Goals

- Provide structured inspection of selected frames
- Maintain clean separation between UI and plugin logic
- Explore modern frontend tooling within Figma plugin constraints

---

## 🧭 Roadmap

- Implement structured frame property extraction
- Introduce Tailwind CSS for scalable UI styling
- Export inspected frames as structured data
- Introduce a structured main ↔ UI messaging layer

---

## 📄 License

MIT
