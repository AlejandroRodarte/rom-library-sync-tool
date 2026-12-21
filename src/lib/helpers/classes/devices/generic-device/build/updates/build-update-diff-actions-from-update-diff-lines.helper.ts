import logger from "../../../../../../objects/logger.object.js";
import type { UpdateDiffAction } from "../../../../../../types/classes/devices/generic-device/updates/update-diff-action.type.js";
import buildUpdateDiffActionFromUpdateDiffLine from "./build-update-diff-action-from-update-diff-line.helper.js";

const buildUpdateDiffActionsFromUpdateDiffLines = (
  updateDiffLines: string[],
): [UpdateDiffAction[], string[]] => {
  const failedLines: string[] = [];

  const updateDiffActions = updateDiffLines
    .map((updateDiffLine) => {
      const [updateDiffAction, parsingError] =
        buildUpdateDiffActionFromUpdateDiffLine(updateDiffLine);

      if (parsingError) {
        logger.warn(
          parsingError.toString(),
          `Will add this diff line to the failed list.`,
        );
        failedLines.push(updateDiffLine);
        return undefined;
      }

      return updateDiffAction;
    })
    .filter((i) => typeof i !== "undefined");

  return [updateDiffActions, failedLines];
};

export default buildUpdateDiffActionsFromUpdateDiffLines;
