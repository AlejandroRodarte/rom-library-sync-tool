import type Title from "../../../classes/entities/title.new.class.js";

const unselectManyTitleGamesByPALAndNTSCLabels = (title: Title): void => {
  if (!title.canUnselect()) return;

  const gameSetHasNTSCLabel = title.selectedGames
    .values()
    .some((game) => game.labels.keys().some((label) => label.includes("NTSC")));
  if (!gameSetHasNTSCLabel) return;

  const gameNamesWithPALLabel = title.selectedGames
    .values()
    .filter((game) => game.labels.keys().some((label) => label.includes("PAL")))
    .map((game) => game.name)
    .toArray();

  title.unselectManyGames(gameNamesWithPALLabel);
};

export default unselectManyTitleGamesByPALAndNTSCLabels;
