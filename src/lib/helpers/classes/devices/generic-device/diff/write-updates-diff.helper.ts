import {
  DIFFS,
  LISTS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DIFF_LINE_SEPARATOR from "../../../../../constants/diff-line-separator.constant.js";
import {
  ADD_UPDATE,
  DELETE_UPDATE,
} from "../../../../../constants/updates/update-diff-action-types.constants.js";
import type { WriteUpdatesDiffOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-updates-diff-operation.interface.js";
import logger from "../../../../../objects/logger.object.js";
import buildLineSetsToAddAndDeleteFromOldAndNewLists from "../../../../build/build-line-sets-to-add-and-delete-from-old-and-new-lists.helper.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";
import readUTF8Lines, {
  type ReadUTF8LinesError,
} from "../../../../extras/fs/read-utf8-lines.helper.js";
import writeLines, {
  type WriteLinesError,
} from "../../../../extras/fs/write-lines.helper.js";

export type WriteUpdatesDiffError =
  ReadUTF8LinesError | OpenFileForWritingError | WriteLinesError;

const fsExtras = {
  readUTF8Lines,
  openFileForWriting,
  writeLines,
};

const writeUpdatesDiff = async (
  op: WriteUpdatesDiffOperation,
): Promise<WriteUpdatesDiffError | undefined> => {
  const [oldUpdateSubpaths, listFileReadError] = await fsExtras.readUTF8Lines(
    op.paths.project[LISTS].file,
  );

  if (listFileReadError) return listFileReadError;

  const [diffFileHandle, diffFileOpenError] = await fsExtras.openFileForWriting(
    op.paths.project[DIFFS].file,
    { overwrite: true },
  );
  if (diffFileOpenError) return diffFileOpenError;

  const newUpdateSubpaths = op.console.games.selected
    .values()
    .reduce<string[]>((pv, cv) => {
      for (const [, selectedUpdate] of cv.selectedUpdates)
        pv.push(`${cv.name}/${selectedUpdate.filename}`);
      return pv;
    }, []);

  const sets = buildLineSetsToAddAndDeleteFromOldAndNewLists(
    oldUpdateSubpaths,
    newUpdateSubpaths,
  );

  logger.debug(
    `Updates subpaths to add: ${sets.add.size}.`,
    `Updates subpaths to delete: ${sets.delete.size}.`,
  );

  let lines: string[] = [];

  for (const updateSubpathToAdd of sets.add) {
    const [gameName, updateFilename] = updateSubpathToAdd.split("/");
    if (!gameName || !updateFilename) continue;

    const game = op.console.games.all.get(gameName);
    if (!game) continue;

    const update = game.getUpdate(updateFilename);
    if (!update) continue;

    const line = `${ADD_UPDATE}${DIFF_LINE_SEPARATOR}${update.fstype}${DIFF_LINE_SEPARATOR}${updateSubpathToAdd}`;
    lines.push(line);
  }

  for (const updateSubpathToDelete of sets.delete) {
    const [gameName, updateFilename] = updateSubpathToDelete.split("/");
    if (!gameName || !updateFilename) continue;

    const game = op.console.games.all.get(gameName);
    if (!game) continue;

    const update = game.getUpdate(updateFilename);
    if (!update) continue;

    const line = `${DELETE_UPDATE}${DIFF_LINE_SEPARATOR}${update.fstype}${DIFF_LINE_SEPARATOR}${updateSubpathToDelete}`;
    lines.push(line);
  }

  const writeError = await fsExtras.writeLines(diffFileHandle, lines);

  if (writeError) {
    await diffFileHandle.close();
    return writeError;
  }

  await diffFileHandle.close();
};

export default writeUpdatesDiff;
