import AppFailedContentExistsError from "../../../../../classes/errors/app-failed-content-exists.error.class.js";
import { DIFFS, FAILED } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import { FILE } from "../../../../../constants/fs/fs-types.constants.js";
import type { SyncEsDeGamelistsOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/sync-es-de-gamelists-operation.interface.js";
import type {
  AddFilePayload,
  AddMethodError,
  FileIO,
} from "../../../../../interfaces/file-io.interface.js";
import environment from "../../../../../objects/environment.object.js";
import logger from "../../../../../objects/logger.object.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";

const fsExtras = {
  openFileForWriting,
};

export type SyncConsoleEsDeGamelistError =
  | OpenFileForWritingError
  | AppFailedContentExistsError;

const syncConsoleEsDeGamelist = async (
  op: SyncEsDeGamelistsOperation,
  fileIO: FileIO,
): Promise<SyncConsoleEsDeGamelistError | undefined> => {
  const args: AddFilePayload = {
    type: FILE,
    srcPath: op.paths.project[DIFFS].file,
    dstPath: op.paths.device.file,
    opts: {
      overwrite: true,
    },
  };

  let addError: AddMethodError | undefined;

  logger.info(
    `===== Adding ES-DE Gamelist File =====`,
    `Source XML filepath: ${op.paths.project[DIFFS].file}`,
    `Device XML filepath: ${op.paths.device.file}`,
  );

  if (!environment.options.simulate.sync) addError = await fileIO.add(args);
  if (!addError) return undefined;

  const [failedFileHandle, failedFileError] = await fsExtras.openFileForWriting(
    op.paths.project[FAILED].file,
    { overwrite: false },
  );

  if (failedFileError) return failedFileError;
  await failedFileHandle.close();

  return new AppFailedContentExistsError(
    `Console ${op.console.name} failed to synchronize its "es-de-gamelist" file. An empty file at ${op.paths.project[FAILED].file} was created to denote the failure.`,
  );
};

export default syncConsoleEsDeGamelist;
