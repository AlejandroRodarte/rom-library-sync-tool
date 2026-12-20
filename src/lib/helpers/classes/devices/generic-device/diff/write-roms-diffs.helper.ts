import GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import { ROMS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import { DIFFS } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildWriteRomsDiffOperations from "../build/operations/build-write-roms-diff-operations.helper.js";
import validateDiffPaths, {
  type ValidateDiffPathsError,
} from "../validate/paths/validate-diff-paths.helper.js";
import writeRomsDiff from "./write-roms-diff.helper.js";

export type WriteRomsDiffsError = ValidateDiffPathsError;

const writeRomsDiffs = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
): Promise<WriteRomsDiffsError | undefined> => {
  const diffPaths = paths.getContentTargetDiffPaths(ROMS);
  const ops = buildWriteRomsDiffOperations(paths, consoles);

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
    logger.info(`Processing ROMs diff file for console ${op.console.name}.`);

    const writeError = await writeRomsDiff(op);
    if (!writeError) {
      logger.info(
        `Successfully built ROMs diff file at ${op.paths.project[DIFFS].file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while producing the ROMs diff file: `,
      writeError.toString(),
      `Will skip the "${ROMS}" content target for all modes on console ${op.console.name}.`,
    );

    const konsole = consoles.get(op.console.name);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: ROMS, payload: {} });
  }
};

export default writeRomsDiffs;
