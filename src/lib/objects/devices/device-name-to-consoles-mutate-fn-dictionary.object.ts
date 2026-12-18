import type Title from "../../classes/entities/title.class.js";
import {
  NINTENDO_GAMEBOY_ADVANCE,
  NINTENDO_GAMECUBE,
  NINTENDO_WII,
  SONY_PLAYSTATION_PORTABLE,
} from "../../constants/consoles/console-names.constants.js";
import {
  COVERS,
  FANART,
  MARQUEES,
  PHYSICAL_MEDIA,
  TITLE_SCREENS,
} from "../../constants/media/media-names.constants.js";
import mutateConsolesUsingDefaultStrategy from "../../helpers/mutate/consoles/mutate-consoles-using-default-strategy.helper.js";
import mutateTitlesByName from "../../helpers/mutate/titles/mutate-titles-by-name.helper.js";
import type { ConsolesMutateFn } from "../../types/consoles/consoles-mutate-fn.type.js";

const steamArtworkTitleMutation = (title: Title) => {
  title.addMediaName(COVERS);
  title.addMediaName(FANART);
  title.addMediaName(TITLE_SCREENS);
  title.addMediaName(PHYSICAL_MEDIA);
  title.addMediaName(MARQUEES);
};

const deviceNameToConsolesMutateFnDictionary: {
  [deviceName: string]: ConsolesMutateFn;
} = {
  "alejandro-g751jt": mutateConsolesUsingDefaultStrategy,
  "steam-deck-lcd-alejandro": (consoles) => {
    mutateConsolesUsingDefaultStrategy(consoles);

    for (const [, konsole] of consoles)
      switch (konsole.name) {
        case NINTENDO_GAMEBOY_ADVANCE:
          mutateTitlesByName(
            konsole.titles,
            new Map(
              [
                "Advance Wars",
                "Mario vs. Donkey Kong",
                "Super Mario Advance",
              ].map((titleName) => [titleName, steamArtworkTitleMutation]),
            ),
          );
          break;
        case NINTENDO_GAMECUBE:
          mutateTitlesByName(
            konsole.titles,
            new Map([
              [
                "Luigi's Mansion",
                (title) => {
                  title.unselectOneGame("Luigi's Mansion (USA, Canada)", {
                    force: true,
                  });
                  title.selectOneGame(
                    "Luigi's Mansion (Europe) (En,Fr,De,Es,It) (Rev 1)",
                    { force: true },
                  );
                },
              ],
            ]),
          );
          break;
        case NINTENDO_WII:
          mutateTitlesByName(
            konsole.titles,
            new Map([
              ["Mario Strikers Charged Football", (title) => title.ban()],
              ["Metal Slug Anthology", (title) => title.ban()],
            ]),
          );
          break;
        case SONY_PLAYSTATION_PORTABLE:
          mutateTitlesByName(
            konsole.titles,
            new Map([
              ["2010 FIFA World Cup : South Africa", (title) => title.ban()],
              ["Densha De Go! Pocket Yamanotesen Hen", (title) => title.ban()],
              ["Dragon Ball Z : Shin Budokai 2", (title) => title.ban()],
              ["FIFA 10", (title) => title.ban()],
              ["Gran Turismo", (title) => title.ban()],
              ["Ridge Racer", (title) => title.ban()],
            ]),
          );
          break;
        default:
          break;
      }
  },
  default: mutateConsolesUsingDefaultStrategy,
};

export default deviceNameToConsolesMutateFnDictionary;
