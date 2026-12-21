import GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import { UPDATES } from "../../../../../constants/content-targets/content-target-names.constants.js";
import { DIFFS } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildWriteUpdatesDiffOperations from "../build/operations/build-write-update-diff-operations.helper.js";
import validateDiffPaths, {
  type ValidateDiffPathsError,
} from "../validate/paths/validate-diff-paths.helper.js";
import writeUpdatesDiff from "./write-updates-diff.helper.js";

export type WriteUpdatesDiffsError = ValidateDiffPathsError;

const writeUpdatesDiffs = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
): Promise<WriteUpdatesDiffsError | undefined> => {
  const diffPaths = paths.getContentTargetDiffPaths(UPDATES);
  const ops = buildWriteUpdatesDiffOperations(paths, consoles);

  logger.debug(`Paths to validate: `, JSON.stringify(diffPaths, undefined, 2));

  const pathsValidationError = await validateDiffPaths(diffPaths);
  if (pathsValidationError) {
    logger.warn(
      `Something went wrong during path validation:`,
      pathsValidationError.toString(),
    );
    return pathsValidationError;
  }

  for (const op of ops) {
    logger.info(`Processing Updates diff file for console ${op.console.name}.`);

    const writeError = await writeUpdatesDiff(op);
    if (!writeError) {
      logger.info(
        `Successfully built Updates diff file at ${op.paths.project[DIFFS].file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while producing the Updates diff file: `,
      writeError.toString(),
      `Will skip the "${UPDATES}" content target for all modes on console ${op.console.name}.`,
    );

    const konsole = consoles.get(op.console.name);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
  }
};

export default writeUpdatesDiffs;
