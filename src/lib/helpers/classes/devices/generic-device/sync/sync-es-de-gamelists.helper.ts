import GenericDevicePaths from "../../../../../classes/devices/generic-device-paths.class.js";
import type FileIOExtras from "../../../../../classes/file-io/file-io-extras.class.js";
import { ES_DE_GAMELISTS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import buildSyncEsDeGamelistsOperations from "../build/operations/build-sync-es-de-gamelists-operations.helper.js";
import validateSyncPaths, {
  type ValidateSyncPathsError,
} from "../validate/paths/validate-sync-paths.helper.js";
import syncConsoleEsDeGamelist from "./sync-console-es-de-gamelist.helper.js";

export type SyncEsDeGamelistsError = ValidateSyncPathsError;

const syncEsDeGamelists = async (
  paths: GenericDevicePaths,
  consoles: Consoles,
  fileIOExtras: FileIOExtras,
): Promise<SyncEsDeGamelistsError | undefined> => {
  const syncPaths = paths.getContentTargetSyncPaths(ES_DE_GAMELISTS);
  logger.debug(`Paths to validate: `, JSON.stringify(syncPaths, undefined, 2));

  const pathsValidationError = await validateSyncPaths(syncPaths, fileIOExtras);
  if (pathsValidationError) {
    logger.warn(
      `Something went wrong during path validation: `,
      pathsValidationError.toString(),
    );
    return pathsValidationError;
  }

  const ops = buildSyncEsDeGamelistsOperations(paths, consoles);

  for (const op of ops) {
    logger.info(
      `Syncing es-de-gamelist file for console ${op.console.name}.`,
      `Device path: ${op.paths.device.file}.`,
    );

    const syncError = await syncConsoleEsDeGamelist(op, fileIOExtras.fileIO);
    if (!syncError) {
      logger.info(
        `Successfully copied over es-de-gamelist file to device path ${op.paths.device.file}.`,
      );
      continue;
    }

    logger.warn(
      `Something went wrong while copying over the new es-de-gamelist file.`,
      syncError.toString(),
      `Will skip the "${ES_DE_GAMELISTS}" content target for console ${op.console.name} on all modes going forward.`,
    );

    const konsole = consoles.get(op.console.name);
    if (!konsole) continue;

    konsole.contentTargetSkipFlags.skip({ type: ES_DE_GAMELISTS, payload: {} });
  }
};

export default syncEsDeGamelists;
