# Minimal setup for monaco/langium with multiple language clients

A minimal install to connect a monaco editor to a langium language server

## Process

### Set up a vite typescript react

1. Install typescript react

```bash
npm create vite@latest
```

2. Add importMetaUrlPlugin and optimize textmate to vite.config.ts

```ts
import importMetaUrlPlugin from "@codingame/esbuild-import-meta-url-plugin";
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["vscode-textmate", "vscode-oniguruma"],
    esbuildOptions: {
      plugins: [importMetaUrlPlugin],
    },
  },
});
```

3. Add "webworker" to tsconfig.app compilerOoptions

```json
{
  "compilerOptions": {
    "lib": ["ES2022", "DOM", "DOM.Iterable", "webworker"]
  }
}
```

### Set up a minimal langium

1. Install dependencies

```bash
npm install langium langium-cli
```

2. Minimal langium language server definition in src/mylang/ls

```json
{
  "projectName": "Mylang",
  "languages": [
    {
      "id": "mylang",
      "grammar": "mylang.langium",
      "fileExtensions": ["mylang"],
      "textMate": {
        "out": "../monaco/mylang-tm-grammar.json"
      }
    }
  ],
  "out": "generated"
}
```

3. Add generator script to package.json

```json
{
  "scripts": {
    "langium:mylang": "langium generate -f src/mylang/ls/langium-config.json"
  }
}
```

### Setup minimal monaco editor

1. Install dependencies

```bash
npm install @typefox/monaco-editor-react
npm install monaco-languageclient @codingame/monaco-vscode-api
```
