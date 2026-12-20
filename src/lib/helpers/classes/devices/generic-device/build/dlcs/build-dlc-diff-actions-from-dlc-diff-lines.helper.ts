import logger from "../../../../../../objects/logger.object.js";
import type { DlcDiffAction } from "../../../../../../types/classes/devices/generic-device/dlcs/dlc-diff-action.type.js";
import buildDlcDiffActionFromDlcDiffLine from "./build-dlc-diff-action-from-dlc-diff-line.helper.js";

const buildDlcDiffActionsFromDlcDiffLines = (
  dlcDiffLines: string[],
): [DlcDiffAction[], string[]] => {
  const failedLines: string[] = [];

  const dlcDiffActions = dlcDiffLines
    .map((dlcDiffLine) => {
      const [dlcDiffAction, parsingError] =
        buildDlcDiffActionFromDlcDiffLine(dlcDiffLine);

      if (parsingError) {
        logger.warn(
          parsingError.toString(),
          `Will add this diff line to the failed list.`,
        );
        failedLines.push(dlcDiffLine);
        return undefined;
      }

      return dlcDiffAction;
    })
    .filter((i) => typeof i !== "undefined");

  return [dlcDiffActions, failedLines];
};

export default buildDlcDiffActionsFromDlcDiffLines;
