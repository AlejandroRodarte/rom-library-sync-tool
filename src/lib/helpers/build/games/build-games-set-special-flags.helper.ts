import type Game from "../../../classes/entities/game.class.js";
import {
  BETA_LABEL_SEGMENT,
  DEMO_LABEL_SEGMENT,
  PROTO_LABEL_SEGMENT,
  SAMPLE_LABEL_SEGMENT,
  VIRTUAL_CONSOLE_LABEL_SEGMENT,
} from "../../../constants/games/game-label-segments.constants.js";
import type { GameSpecialFlags } from "../../../interfaces/games/game-special-flags.interface.js";

const UNRELEASED_LABEL_SEGMENT_LIST = [
  BETA_LABEL_SEGMENT,
  PROTO_LABEL_SEGMENT,
  DEMO_LABEL_SEGMENT,
  SAMPLE_LABEL_SEGMENT,
];

const buildGamesSetSpecialFlags = (
  games: ReadonlyMap<string, Game>,
): GameSpecialFlags => {
  const allGamesAreUnreleased = games.values().every((game) =>
    game.labels.keys().some((label) => {
      for (const unwantedLabelSegment of UNRELEASED_LABEL_SEGMENT_LIST) {
        if (label.includes(unwantedLabelSegment)) return true;
      }
      return false;
    }),
  );

  const allGamesAreBeta = games
    .values()
    .every((game) =>
      game.labels.keys().some((label) => label.includes(BETA_LABEL_SEGMENT)),
    );

  const allGamesAreProto = games
    .values()
    .every((game) =>
      game.labels.keys().some((label) => label.includes(PROTO_LABEL_SEGMENT)),
    );

  const allGamesAreDemo = games
    .values()
    .every((game) =>
      game.labels.keys().some((label) => label.includes(DEMO_LABEL_SEGMENT)),
    );

  const allGamesAreSample = games
    .values()
    .every((game) =>
      game.labels.keys().some((label) => label.includes(SAMPLE_LABEL_SEGMENT)),
    );

  const allGamesAreForVirtualConsole = games
    .values()
    .every((game) =>
      game.labels
        .keys()
        .some((label) => label.includes(VIRTUAL_CONSOLE_LABEL_SEGMENT)),
    );

  return {
    allGamesAreUnreleased,
    allGamesAreBeta,
    allGamesAreProto,
    allGamesAreDemo,
    allGamesAreSample,
    allGamesAreForVirtualConsole,
  };
};

export default buildGamesSetSpecialFlags;
