import AppFailedContentExistsError from "../../../../../classes/errors/app-failed-content-exists.error.class.js";
import { UPDATES } from "../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import { ADD_UPDATE } from "../../../../../constants/updates/update-diff-action-types.constants.js";
import type { SyncUpdatesOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/sync-updates-operation.interface.js";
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
import buildUpdateDiffActionsFromUpdateDiffLines from "../build/updates/build-update-diff-actions-from-update-diff-lines.helper.js";
import buildUpdateDiffLineFromUpdateDiffAction from "../build/updates/build-update-diff-line-from-update-diff-action.helper.js";
import syncUpdateDiffAction from "./sync-update-diff-action.helper.js";

const fsExtras = {
  openFileForWriting,
  readUTF8Lines,
  unlink,
  writeLines,
};

export type SyncConsoleUpdatesError =
  | OpenFileForWritingError
  | ReadUTF8LinesError
  | UnlinkError
  | WriteLinesError
  | AppFailedContentExistsError;

const syncConsoleUpdates = async (
  op: SyncUpdatesOperation,
  fileIO: FileIO,
): Promise<SyncConsoleUpdatesError | undefined> => {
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

  const [updateDiffActions, parsingFailedLines] =
    buildUpdateDiffActionsFromUpdateDiffLines(diffLines);
  const failedDiffLines = [...parsingFailedLines];

  for (const updateDiffAction of updateDiffActions) {
    logger.info(
      `----- Processing Update Diff Action -----`,
      `Action type: ${updateDiffAction.type}`,
      `Update filesystem type: ${updateDiffAction.data.fs.type}`,
      `Update Subpath: ${updateDiffAction.type === ADD_UPDATE ? `${updateDiffAction.data.subpath.parentFolder}/${updateDiffAction.data.subpath.filename}` : updateDiffAction.data.subpath}`,
    );

    const syncDiffActionError = await syncUpdateDiffAction(
      updateDiffAction,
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
      failedDiffLines.push(
        buildUpdateDiffLineFromUpdateDiffAction(updateDiffAction),
      );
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
    `Console ${op.console.name} failed to synchronize some of its "${UPDATES}" content. Please check file at ${op.paths.project[FAILED].file} to know exactly what operations failed.`,
  );
};

export default syncConsoleUpdates;
