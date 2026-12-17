import {
  DIFF,
  DIFF_SYNC,
  LIST,
  LIST_DIFF,
  LIST_DIFF_SYNC,
  SYNC,
} from "../../../constants/modes/mode-names.constants.js";
import type { ConsoleName } from "../../../types/consoles/console-name.type.js";
import type { ModeName } from "../../../types/modes/mode-name.type.js";

const buildConsoleNamesFromModes = (
  mode: ModeName,
  modeConsoleNames: {
    list: ReadonlySet<ConsoleName>;
    diff: ReadonlySet<ConsoleName>;
    sync: ReadonlySet<ConsoleName>;
  },
): ReadonlySet<ConsoleName> => {
  let consoleNames: ReadonlySet<ConsoleName>;

  switch (mode) {
    case LIST: {
      consoleNames = modeConsoleNames.list;
      break;
    }
    case DIFF: {
      consoleNames = modeConsoleNames.diff;
      break;
    }
    case SYNC: {
      consoleNames = modeConsoleNames.sync;
      break;
    }
    case LIST_DIFF: {
      consoleNames = modeConsoleNames.list.intersection(modeConsoleNames.diff);
      break;
    }
    case DIFF_SYNC: {
      consoleNames = modeConsoleNames.diff.intersection(modeConsoleNames.sync);
      break;
    }
    case LIST_DIFF_SYNC: {
      consoleNames = modeConsoleNames.list.intersection(
        modeConsoleNames.diff.intersection(modeConsoleNames.sync),
      );
      break;
    }
  }

  return consoleNames;
};

export default buildConsoleNamesFromModes;
