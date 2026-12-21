import AppFailedContentExistsError from "../../../../../classes/errors/app-failed-content-exists.error.class.js";
import { DLCS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import { ADD_DLC } from "../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import type { SyncDlcsOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/sync-dlcs-operation.interface.js";
import type { FileIO } from "../../../../../interfaces/file-io.interface.js";
import logger from "../../../../../objects/logger.object.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";
import readUTF8Lines, {
  type ReadUTF8LinesError,
} from "../../../../extras/fs/read-utf8-lines.helper.js";
import writeLines, {
  type WriteLinesError,
} from "../../../../extras/fs/write-lines.helper.js";
import unlink, {
  type UnlinkError,
} from "../../../../wrappers/modules/fs/unlink.helper.js";
import buildDlcDiffActionsFromDlcDiffLines from "../build/dlcs/build-dlc-diff-actions-from-dlc-diff-lines.helper.js";
import buildDlcDiffLineFromDlcDiffAction from "../build/dlcs/build-dlc-diff-line-from-dlc-diff-action.helper.js";
import syncDlcDiffAction from "./sync-dlc-diff-action.helper.js";

const fsExtras = {
  openFileForWriting,
  readUTF8Lines,
  unlink,
  writeLines,
};

export type SyncConsoleDlcsError =
  | OpenFileForWritingError
  | ReadUTF8LinesError
  | UnlinkError
  | WriteLinesError
  | AppFailedContentExistsError;

const syncConsoleDlcs = async (
  op: SyncDlcsOperation,
  fileIO: FileIO,
): Promise<SyncConsoleDlcsError | undefined> => {
  const [failedFileHandle, failedFileError] = await fsExtras.openFileForWriting(
    op.paths.project[FAILED].file,
    {
      overwrite: false,
    },
  );
  if (failedFileError) return failedFileError;

  const [diffLines, diffReadError] = await fsExtras.readUTF8Lines(
    op.paths.project[DIFFS].file,
  );
  if (diffReadError) return diffReadError;

  const [dlcDiffActions, parsingFailedLines] =
    buildDlcDiffActionsFromDlcDiffLines(diffLines);
  const failedDiffLines = [...parsingFailedLines];

  for (const dlcDiffAction of dlcDiffActions) {
    logger.info(
      `----- Processing DLC Diff Action -----`,
      `Action type: ${dlcDiffAction.type}`,
      `DLC filesystem type: ${dlcDiffAction.data.fs.type}`,
      `DLC Subpath: ${dlcDiffAction.type === ADD_DLC ? `${dlcDiffAction.data.subpath.parentFolder}/${dlcDiffAction.data.subpath.filename}` : dlcDiffAction.data.subpath}`,
    );

    const syncDiffActionError = await syncDlcDiffAction(
      dlcDiffAction,
      {
        db: op.paths.db.dir,
        device: op.paths.device.dir,
      },
      fileIO,
    );

    if (syncDiffActionError) {
      logger.warn(
        `Failed to synchronize this diff action: `,
        syncDiffActionError.toString(),
        `Will add this to the failed diff line list.`,
      );
      failedDiffLines.push(buildDlcDiffLineFromDlcDiffAction(dlcDiffAction));
    } else logger.info(`Successfully processed this diff action. Continuing.`);
  }

  if (failedDiffLines.length === 0) {
    logger.info(
      `No failures occurred during synchronization. Deleting empty failed file at ${op.paths.project[FAILED].file}.`,
    );
    await failedFileHandle.close();
    const unlinkError = await fsExtras.unlink(op.paths.project[FAILED].file);
    if (unlinkError) return unlinkError;
    return undefined;
  }

  logger.warn(
    `Failures that occured during synchronization: ${failedDiffLines.length}. Will write them into failed file at ${op.paths.project[FAILED].file}.`,
  );

  const writeFailedLinesError = await fsExtras.writeLines(
    failedFileHandle,
    failedDiffLines,
    "utf8",
  );

  if (writeFailedLinesError) {
    await failedFileHandle.close();
    return writeFailedLinesError;
  }

  await failedFileHandle.close();

  return new AppFailedContentExistsError(
    `Console ${op.console.name} failed to synchronize some of its "${DLCS}" content. Please check file at ${op.paths.project[FAILED].file} to know exactly what operations failed.`,
  );
};

export default syncConsoleDlcs;
