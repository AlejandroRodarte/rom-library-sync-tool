import type Title from "../../../classes/entities/title.new.class.js";
import type { GameLanguage } from "../../../types/games/game-language.type.js";

interface GameNameAndLanguages {
  name: string;
  languages: ReadonlySet<GameLanguage>;
}

const unselectManyTitleGamesByLanguagesPriorityList = (
  title: Title,
  languagePriorityList: GameLanguage[],
): void => {
  if (!title.canUnselect()) return;

  let gamesWithLanguages: GameNameAndLanguages[] = title.selectedGames
    .values()
    .filter((game) => game.languages.size > 0)
    .map((game) => ({ name: game.name, languages: game.languages }))
    .toArray();

  for (const language of languagePriorityList) {
    if (!title.canUnselect()) break;

    const gamesWithoutLanguage = gamesWithLanguages.filter(
      (game) => !game.languages.has(language),
    );

    const gamesSetLacksLanguage =
      gamesWithoutLanguage.length === gamesWithLanguages.length;
    if (gamesSetLacksLanguage) continue;

    const gameNamesWithoutLanguage = gamesWithoutLanguage.map(
      (game) => game.name,
    );

    title.unselectManyGames(gameNamesWithoutLanguage);
    gamesWithLanguages = gamesWithLanguages.filter(
      (game) => !gameNamesWithoutLanguage.includes(game.name),
    );
  }
};

export default unselectManyTitleGamesByLanguagesPriorityList;
