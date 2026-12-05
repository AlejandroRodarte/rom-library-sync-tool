import type { GameLabelsAndLanguages } from "../../../interfaces/games/game-labels-and-languages.interface.js";
import type { GameLanguage } from "../../../types/games/game-language.type.js";
import typeGuards from "../../typescript/guards/index.js";

const buildGameLabelsAndLanguagesFromName = (
  name: string,
): GameLabelsAndLanguages => {
  const labels: Set<string> = new Set();
  const languages: Set<GameLanguage> = new Set();

  const labelsRegexp = /\((.*?)\)/g;
  const matches = name.matchAll(labelsRegexp);

  for (const match of matches) {
    const [, parenthesesText] = match;
    if (parenthesesText) {
      const parenthesesGroups = parenthesesText.split(",");
      for (const parenthesesGroup of parenthesesGroups) {
        const parenthesesItems = parenthesesGroup.split("+");
        parenthesesItems.forEach((item) => {
          const trimmedItem = item.trim();
          const itemIsALanguage = typeGuards.isRomLanguage(trimmedItem);
          if (itemIsALanguage) languages.add(trimmedItem);
          else labels.add(trimmedItem);
        });
      }
    }
  }

  return { labels, languages };
};

export default buildGameLabelsAndLanguagesFromName;
