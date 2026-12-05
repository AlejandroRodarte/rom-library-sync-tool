import type Title from "../../../classes/entities/title.new.class.js";

interface GameNameAndLanguageAmount {
  name: string;
  languageAmount: number;
}

const unselectManyTitleGamesByHighestLanguageAmount = (title: Title): void => {
  if (!title.canUnselect()) return;

  const selectedGamesWithLanguages: GameNameAndLanguageAmount[] =
    title.selectedGames
      .values()
      .filter((game) => game.languages.size > 0)
      .map((game) => ({
        name: game.name,
        languageAmount: game.languages.size,
      }))
      .toArray();

  const gameNamesWithHighestLanguageAmount: string[] = [];
  let highestLanguageAmount = 0;

  let firstGame = true;
  for (const game of selectedGamesWithLanguages) {
    if (firstGame) {
      gameNamesWithHighestLanguageAmount.push(game.name);
      highestLanguageAmount = game.languageAmount;
      firstGame = false;
      continue;
    }

    let comparisonResult = 0;
    if (game.languageAmount > highestLanguageAmount) comparisonResult = 1;
    else if (game.languageAmount < highestLanguageAmount) comparisonResult = -1;

    const sameLanguageAmountFound = comparisonResult === 0;
    const newHighestLanguageAmountFound = comparisonResult === 1;

    if (sameLanguageAmountFound)
      gameNamesWithHighestLanguageAmount.push(game.name);
    else if (newHighestLanguageAmountFound) {
      gameNamesWithHighestLanguageAmount.length = 0;
      gameNamesWithHighestLanguageAmount.push(game.name);
      highestLanguageAmount = game.languageAmount;
    }
  }

  for (const game of selectedGamesWithLanguages) {
    const gameHasLowerLanguageAmount =
      !gameNamesWithHighestLanguageAmount.includes(game.name);
    if (gameHasLowerLanguageAmount) title.unselectOneGame(game.name);
  }
};

export default unselectManyTitleGamesByHighestLanguageAmount;
