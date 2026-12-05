import type Title from "../../../classes/entities/title.new.class.js";
import { BIOS_TITLE_SEGMENT } from "../../../constants/titles/title-name-segments.constnats.js";
import bannedGameLabelsPriorityList from "../../../objects/helpers/mutate/titles/filters/filter-title-using-default-strategy/banned-game-labels-priority-list.object.js";
import gameCountriesPriorityList from "../../../objects/helpers/mutate/titles/filters/filter-title-using-default-strategy/game-countries-priority-list.object.js";
import gameLanguagesPriorityList from "../../../objects/helpers/mutate/titles/filters/filter-title-using-default-strategy/game-languages-priority-list.object.js";
import gameVersionSystemsPriorityList from "../../../objects/helpers/mutate/titles/filters/filter-title-using-default-strategy/game-version-systems-priority-list.object.js";
import whitelistedGameLabelsPriorityList from "../../../objects/helpers/mutate/titles/filters/filter-title-using-default-strategy/whitelisted-game-labels-priority-list.object.js";
import buildGameVersionSystemsListFromTitleAndBaseList from "../../build/games/build-game-version-systems-list-from-title-and-base-list.helper.js";
import unselectManyTitleGamesByBannedLabelSegmentsImposedBySpecialFlags from "./unselect-many-title-games-by-banned-label-segments-imposed-by-special-flags.helper.js";
import unselectManyTitleGamesByBannedLabelSegmentsPriorityList from "./unselect-many-title-games-by-banned-label-segments-priority-list.helper.js";
import unselectManyTitleGamesByBannedLabelsPriorityList from "./unselect-many-title-games-by-banned-labels-priority-list.helper.js";
import unselectManyTitleGamesByCountryPriorityList from "./unselect-many-title-games-by-country-priority-list.helper.js";
import unselectManyTitleGamesByHighestLanguageAmount from "./unselect-many-title-games-by-highest-language-amount.helper.js";
import unselectManyTitleGamesByLanguagesPriorityList from "./unselect-many-title-games-by-languages-priority-list.helper.js";
import unselectManyTitleGamesByPALAndNTSCLabels from "./unselect-many-title-games-by-pal-and-ntsc-labels.helper.js";
import unselectManyTitleGamesByVersionSystemsPriorityList from "./unselect-many-title-games-by-version-systems-priority-list.helper.js";
import unselectManyTitleGamesByWhitelistedLabelsPriorityList from "./unselect-many-title-games-by-whitelisted-labels-priority-list.helper.js";

const mutateTitleUsingDefaultStrategy = (title: Title): void => {
  if (!title.canUnselect()) return;

  let type: "normal" | "bios" = "normal";
  const titleIsBios = title.name.includes(BIOS_TITLE_SEGMENT);
  if (titleIsBios) type = "bios";

  if (type === "normal") {
    unselectManyTitleGamesByCountryPriorityList(
      title,
      gameCountriesPriorityList,
    );
    unselectManyTitleGamesByLanguagesPriorityList(
      title,
      gameLanguagesPriorityList,
    );
    unselectManyTitleGamesByHighestLanguageAmount(title);
  }

  unselectManyTitleGamesByBannedLabelSegmentsImposedBySpecialFlags(title);

  if (type === "normal")
    unselectManyTitleGamesByBannedLabelSegmentsPriorityList(title, ["Disk"]);

  unselectManyTitleGamesByVersionSystemsPriorityList(
    title,
    buildGameVersionSystemsListFromTitleAndBaseList(
      title,
      gameVersionSystemsPriorityList,
    ),
  );

  if (type === "normal") {
    unselectManyTitleGamesByPALAndNTSCLabels(title);
    unselectManyTitleGamesByBannedLabelsPriorityList(
      title,
      bannedGameLabelsPriorityList,
    );
    unselectManyTitleGamesByWhitelistedLabelsPriorityList(
      title,
      whitelistedGameLabelsPriorityList,
    );
  }
};

export default mutateTitleUsingDefaultStrategy;
