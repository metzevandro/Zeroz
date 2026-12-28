const REPOSITORY = "https://github.com/metzevandro/Zeroz";
const FIGMA_FILE =
  "https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System";

const figmaPage = (nodeId: string) => `${FIGMA_FILE}?node-id=${nodeId}`;

export const LINKS = {
  repository: REPOSITORY,
  issues: `${REPOSITORY}/issues`,
  changelog: `${REPOSITORY}/blob/master/CHANGELOG.md`,
  guide: `${REPOSITORY}/blob/master/docs/guia/README.md`,
  brandGuide: `${REPOSITORY}/blob/master/docs/guia/03-identidade-visual.md`,
  tokensSource: `${REPOSITORY}/tree/master/src/scss/tokens`,
  npm: "https://www.npmjs.com/package/design-system-zeroz",
  figma: figmaPage("21-4682"),
};

export const FIGMA_TOKENS = {
  colors: figmaPage("2256-32444"),
  typography: figmaPage("2243-30998"),
  spacing: figmaPage("2258-33739"),
  borders: figmaPage("2258-33738"),
  shadows: figmaPage("2321-2898"),
};

export const storyPath = (id: string) => `./?path=/docs/${id}--docs`;
