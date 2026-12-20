import type GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import type FileIOExtras from "../../../../../classes/file-io/file-io-extras.class.js";
import { UPDATES } from "../../../../../constants/content-targets/content-target-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildWriteUpdatesListOperations from "../build/operations/build-write-updates-list-operations.helper.js";
import type { ValidateListPathsError } from "../validate/paths/validate-list-paths.helper.js";
import validateListPaths from "../validate/paths/validate-list-paths.helper.js";
import writeUpdatesList from "./write-updates-list.helper.js";

export type WriteUpdatesListsError = ValidateListPathsError;

const writeUpdatesLists = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
  fileIOExtras: FileIOExtras,
): Promise<WriteUpdatesListsError | undefined> => {
  const listPaths = paths.getContentTargetListPaths(UPDATES);
  const ops = buildWriteUpdatesListOperations(paths, consoles);

  logger.debug(`Paths to validate: `, JSON.stringify(listPaths, undefined, 2));

  const dirsValidationError = await validateListPaths(listPaths, fileIOExtras);
  if (dirsValidationError) {
    logger.warn(
      `Something went wrong during path validation: `,
      dirsValidationError.toString(),
    );
    return dirsValidationError;
  }

  for (const op of ops) {
    logger.info(
      `Processing Updates list operation for console ${op.names.console}.`,
    );

    const writeError = await writeUpdatesList(op, fileIOExtras.fileIO.ls);
    if (!writeError) {
      logger.info(
        `Successfully produced Updates list file at ${op.paths.project.file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while producing Updates list file: `,
      writeError.toString(),
      `Will skip "${UPDATES}" content target (for all modes) for console ${op.names.console}.`,
    );

    const konsole = consoles.get(op.names.console);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
  }
};

export default writeUpdatesLists;
