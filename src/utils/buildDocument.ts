import type { Stylesheet } from "../types/Stylesheet";

const buildDocument = (stylesheets: Stylesheet[], content: string): string => {
  const styleTags = stylesheets
    .map((stylesheet) => `<style>${stylesheet.css}</style>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  ${styleTags}
</head>
<body>
  ${content}
</body>
</html>`;
};

export default buildDocument;
