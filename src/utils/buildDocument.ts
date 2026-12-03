import type { Stylesheet } from "../types/Stylesheet";
import type { EditorsPanelState } from "../components/technical-mode/editors-panel";

const buildDocument = (
  stylesheets: Stylesheet[],
  editors: EditorsPanelState,
): string => {
  const styleTags = stylesheets
    .map((stylesheet) => `<style>${stylesheet.css}</style>`)
    .join("\n");

  const rootStyles = `
  <style>
    :root {
      width: 100%;
      height: 100%;
      margin: 0;
    }

    body {
      width: 100%;
      height: 100%;
      margin: 0;
    }
  </style>
  `;

  const editorsStyles = `
  <style>
    ${editors.css}
  </style>
  `;

  const editorsScripts = `
  <script>
    ${editors.js}
  </script>
  `;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  ${rootStyles}
  ${styleTags}
  ${editorsStyles}
</head>
<body>
  ${editors.html}
  ${editorsScripts}
</body>
</html>`;
};

export default buildDocument;
