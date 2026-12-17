import buildConsoleNameFromDiffFilenameUsingDefaultStrategy from "../../helpers/build/consoles/build-console-name-from-diff-filename-using-default-strategy.helper.js";
import type { ConsoleName } from "../../types/consoles/console-name.type.js";

const deviceNameToTryBuildConsoleNameFromDiffFilename: {
  [deviceName: string]: (diffFilename: string) => ConsoleName | null;
} = {
  "alejandro-g751jt": buildConsoleNameFromDiffFilenameUsingDefaultStrategy,
  "steam-deck-lcd-alejandro":
    buildConsoleNameFromDiffFilenameUsingDefaultStrategy,
  default: buildConsoleNameFromDiffFilenameUsingDefaultStrategy,
};

export default deviceNameToTryBuildConsoleNameFromDiffFilename;
