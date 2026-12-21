import type GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import type FileIOExtras from "../../../../../classes/file-io/file-io-extras.class.js";
import { DLCS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildWriteDlcsListOperations from "../build/operations/build-write-dlcs-list-operations.helper.js";
import type { ValidateListPathsError } from "../validate/paths/validate-list-paths.helper.js";
import validateListPaths from "../validate/paths/validate-list-paths.helper.js";
import writeDlcsList from "./write-dlcs-list.helper.js";

export type WriteDlcsListsError = ValidateListPathsError;

const writeDlcsLists = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
  fileIOExtras: FileIOExtras,
): Promise<WriteDlcsListsError | undefined> => {
  const listPaths = paths.getContentTargetListPaths(DLCS);
  const ops = buildWriteDlcsListOperations(paths, consoles);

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
      `Processing DLCs list operation for console ${op.names.console}.`,
    );

    const writeError = await writeDlcsList(op, fileIOExtras.fileIO.ls);
    if (!writeError) {
      logger.info(
        `Successfully produced DLCs list file at ${op.paths.project.file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while producing DLCs list file: `,
      writeError.toString(),
      `Will skip "${DLCS}" content target (for all modes) for console ${op.names.console}.`,
    );

    const konsole = consoles.get(op.names.console);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: DLCS, payload: {} });
  }
};

export default writeDlcsLists;
