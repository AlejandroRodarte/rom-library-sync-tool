import { COMMODORE_64 } from "../../../constants/consoles/console-names.constants.js";
import type { ConsolesMutateFn } from "../../../types/consoles/consoles-mutate-fn.type.js";
import mutateTitleUsingDefaultStrategy from "../titles/mutate-title-using-default-strategy.helper.js";

const mutateConsolesUsingDefaultStrategy: ConsolesMutateFn = (consoles) => {
  for (const [, konsole] of consoles) {
    for (const [, title] of konsole.titles)
      mutateTitleUsingDefaultStrategy(title);

    switch (konsole.name) {
      case COMMODORE_64: {
        for (const [, title] of konsole.titles) {
          const romFiletypeToGameNameListDictionary: Map<string, string[]> =
            new Map();

          for (const [, game] of title.selectedGames) {
            const filetypes = game.selectedRoms
              .values()
              .map((rom) => rom.filetype);

            for (const filetype of filetypes) {
              const gameNameList =
                romFiletypeToGameNameListDictionary.get(filetype);

              if (gameNameList) gameNameList.push(game.name);
              else
                romFiletypeToGameNameListDictionary.set(filetype, [game.name]);
            }
          }

          if (
            romFiletypeToGameNameListDictionary.has("crt") &&
            romFiletypeToGameNameListDictionary.has("g64")
          )
            title.unselectManyGames(
              romFiletypeToGameNameListDictionary.get("g64")!,
            );
          else if (
            romFiletypeToGameNameListDictionary.has("g64") &&
            romFiletypeToGameNameListDictionary.has("tap")
          )
            title.unselectManyGames(
              romFiletypeToGameNameListDictionary.get("tap")!,
            );
        }

        for (const [, game] of konsole.games) {
          const basename = game.name;
          const filetypes = game.roms
            .values()
            .map((rom) => rom.filetype)
            .toArray();

          if (filetypes.includes("crt") && filetypes.includes("g64"))
            game.unselectOneRom(`${basename}.g64`);
          else if (filetypes.includes("g64") && filetypes.includes("tap"))
            game.unselectOneRom(`${basename}.tap`);
        }
        break;
      }
      default:
        break;
    }
  }
};

export default mutateConsolesUsingDefaultStrategy;
