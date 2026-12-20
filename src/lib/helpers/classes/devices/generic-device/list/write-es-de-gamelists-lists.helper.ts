import GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import type FileIOExtras from "../../../../../classes/file-io/file-io-extras.class.js";
import { ES_DE_GAMELISTS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildWriteEsDeGamelistsListOperations from "../build/operations/build-write-es-de-gamelists-list-operations.helper.js";
import validateListPaths, {
  type ValidateListPathsError,
} from "../validate/paths/validate-list-paths.helper.js";
import writeEsDeGamelistsList from "./write-es-de-gamelists-list.helper.js";

export type WriteEsDeGamelistsListsError = ValidateListPathsError;

const writeEsDeGamelistsLists = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
  fileIOExtras: FileIOExtras,
): Promise<WriteEsDeGamelistsListsError | undefined> => {
  const listPaths = paths.getContentTargetListPaths(ES_DE_GAMELISTS);
  const ops = buildWriteEsDeGamelistsListOperations(paths, consoles);

  logger.debug(`Paths to validate: `, JSON.stringify(listPaths, undefined, 2));

  const pathsValidationError = await validateListPaths(listPaths, fileIOExtras);
  if (pathsValidationError) {
    logger.warn(
      `Something went wrong during path validation: `,
      pathsValidationError.toString(),
    );
    return pathsValidationError;
  }

  for (const op of ops) {
    logger.info(
      `Processing es-de-gamelist list file for console ${op.names.console}.`,
    );

    const writeError = await writeEsDeGamelistsList(
      op,
      fileIOExtras.fileIO.get,
    );
    if (!writeError) {
      logger.info(
        `Successfully listed es-de-gamelist file at ${op.paths.project.file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while producing the es-de-gamelist file.`,
      writeError.toString(),
      `Will skip the "${ES_DE_GAMELISTS}" content target for all modes on console ${op.names.console}.`,
    );

    const konsole = consoles.get(op.names.console);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: ES_DE_GAMELISTS, payload: {} });
  }
};

export default writeEsDeGamelistsLists;
