import type Title from "../../../classes/entities/title.new.class.js";

const unselectManyTitleGamesByBannedLabelSegmentsPriorityList = (
  title: Title,
  labelSegmentsPriorityList: string[],
): void => {
  for (const bannedLabelSegment of labelSegmentsPriorityList) {
    if (!title.canUnselect()) break;

    const gameNamesWithBannedLabelSegment = title.selectedGames
      .values()
      .filter((game) =>
        game.labels.keys().some((label) => label.includes(bannedLabelSegment)),
      )
      .map((game) => game.name)
      .toArray();

    title.unselectManyGames(gameNamesWithBannedLabelSegment);
  }
};

export default unselectManyTitleGamesByBannedLabelSegmentsPriorityList;
