import type Title from "../../../classes/entities/title.new.class.js";
import { VIRTUAL_CONSOLE_LABEL_SEGMENT } from "../../../constants/games/game-label-segments.constants.js";
import UNRELEASED_ROM_LABEL_SEGMENTS from "../../../constants/games/unreleased-game-label-segments.constant.js";
import type { GameCountry } from "../../../types/games/game-country.type.js";

const unselectManyTitleGamesByCountryPriorityList = (
  title: Title,
  countryPriorityList: GameCountry[],
): void => {
  if (!title.canUnselect()) return;
  const specialFlags = title.getGamesSetSpecialFlags("selected");

  const unselectNonCountryRoms = (country: string): void => {
    const nonCountryGameNames = title.selectedGames
      .values()
      .filter((game) => !game.labels.has(country))
      .map((game) => game.name)
      .toArray();

    title.unselectManyGames(nonCountryGameNames);
  };

  for (const country of countryPriorityList) {
    const countryGames = title.selectedGames
      .values()
      .filter((game) => game.labels.has(country))
      .toArray();

    const countryGamesFound = countryGames.length > 0;
    if (!countryGamesFound) continue;

    if (
      specialFlags.allGamesAreUnreleased ||
      specialFlags.allGamesAreForVirtualConsole
    ) {
      unselectNonCountryRoms(country);
      return;
    }

    const releasedCountryGames = countryGames.filter(
      (game) =>
        !game.labels.keys().some((label) => {
          for (const unwantedLabelSegment of UNRELEASED_ROM_LABEL_SEGMENTS) {
            if (label.includes(unwantedLabelSegment)) return true;
          }
          return false;
        }),
    );

    const allCountryGamesAreUnreleased = releasedCountryGames.length === 0;
    if (allCountryGamesAreUnreleased) continue;

    const allReleasedCountryGamesAreForVirtualConsole =
      releasedCountryGames.every((game) =>
        game.labels.keys().some((label) =>
          label.includes(VIRTUAL_CONSOLE_LABEL_SEGMENT),
        ),
      );
    if (allReleasedCountryGamesAreForVirtualConsole) continue;

    unselectNonCountryRoms(country);
    return;
  }
};

export default unselectManyTitleGamesByCountryPriorityList;
