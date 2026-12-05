import type Title from "../../../classes/entities/title.new.class.js";

const unselectManyTitleGamesByWhitelistedLabelsPriorityList = (
  title: Title,
  labelPriorityList: string[],
): void => {
  if (!title.canUnselect()) return;

  for (const wantedExactLabel of labelPriorityList) {
    const gameNamesWithoutWhitelistedLabel = title.selectedGames
      .values()
      .filter((game) => !game.labels.has(wantedExactLabel))
      .map((game) => game.name)
      .toArray();

    const gamesSetLacksWhitelistedLabel =
      gameNamesWithoutWhitelistedLabel.length === title.selectedGamesSize;
    if (gamesSetLacksWhitelistedLabel) continue;

    title.unselectManyGames(gameNamesWithoutWhitelistedLabel);
  }
};

export default unselectManyTitleGamesByWhitelistedLabelsPriorityList;
