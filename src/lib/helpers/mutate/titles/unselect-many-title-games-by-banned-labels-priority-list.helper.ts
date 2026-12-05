import type Title from "../../../classes/entities/title.new.class.js";

const unselectManyTitleGamesByBannedLabelsPriorityList = (
  title: Title,
  labelPriorityList: string[],
): void => {
  for (const bannedLabel of labelPriorityList) {
    if (!title.canUnselect()) return;

    const gameNamesWithBannedLabel = title.selectedGames
      .values()
      .filter((game) => game.labels.has(bannedLabel))
      .map((game) => game.name)
      .toArray();

    const allGamesHaveBannedLabel =
      gameNamesWithBannedLabel.length === title.selectedGamesSize;
    if (allGamesHaveBannedLabel) continue;

    title.unselectManyGames(gameNamesWithBannedLabel);
  }
};

export default unselectManyTitleGamesByBannedLabelsPriorityList;
