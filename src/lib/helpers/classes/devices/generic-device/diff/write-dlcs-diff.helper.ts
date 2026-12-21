import {
  DIFFS,
  LISTS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DIFF_LINE_SEPARATOR from "../../../../../constants/diff-line-separator.constant.js";
import {
  ADD_DLC,
  DELETE_DLC,
} from "../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import type { WriteDlcsDiffOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-dlcs-diff-operation.interface.js";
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

export type WriteDlcsDiffError =
  ReadUTF8LinesError | OpenFileForWritingError | WriteLinesError;

const fsExtras = {
  readUTF8Lines,
  openFileForWriting,
  writeLines,
};

const writeDlcsDiff = async (
  op: WriteDlcsDiffOperation,
): Promise<WriteDlcsDiffError | undefined> => {
  const [oldDlcSubpaths, listFileReadError] = await fsExtras.readUTF8Lines(
    op.paths.project[LISTS].file,
  );

  if (listFileReadError) return listFileReadError;

  const [diffFileHandle, diffFileOpenError] = await fsExtras.openFileForWriting(
    op.paths.project[DIFFS].file,
    { overwrite: true },
  );
  if (diffFileOpenError) return diffFileOpenError;

  const newDlcSubpaths = op.console.games.selected
    .values()
    .reduce<string[]>((pv, cv) => {
      for (const [, selectedDlc] of cv.selectedDlcs)
        pv.push(`${cv.name}/${selectedDlc.filename}`);
      return pv;
    }, []);

  const sets = buildLineSetsToAddAndDeleteFromOldAndNewLists(
    oldDlcSubpaths,
    newDlcSubpaths,
  );

  logger.debug(
    `DLC subpaths to add: ${sets.add.size}.`,
    `DLC subpaths to delete: ${sets.delete.size}.`,
  );

  let lines: string[] = [];

  for (const dlcSubpathToAdd of sets.add) {
    const [gameName, dlcFilename] = dlcSubpathToAdd.split("/");
    if (!gameName || !dlcFilename) continue;

    const game = op.console.games.all.get(gameName);
    if (!game) continue;

    const dlc = game.getDlc(dlcFilename);
    if (!dlc) continue;

    const line = `${ADD_DLC}${DIFF_LINE_SEPARATOR}${dlc.fstype}${DIFF_LINE_SEPARATOR}${dlcSubpathToAdd}`;
    lines.push(line);
  }

  for (const dlcSubpathToDelete of sets.delete) {
    const [gameName, dlcFilename] = dlcSubpathToDelete.split("/");
    if (!gameName || !dlcFilename) continue;

    const game = op.console.games.all.get(gameName);
    if (!game) continue;

    const dlc = game.getDlc(dlcFilename);
    if (!dlc) continue;

    const line = `${DELETE_DLC}${DIFF_LINE_SEPARATOR}${dlc.fstype}${DIFF_LINE_SEPARATOR}${dlcSubpathToDelete}`;
    lines.push(line);
  }

  const writeError = await fsExtras.writeLines(diffFileHandle, lines);

  if (writeError) {
    await diffFileHandle.close();
    return writeError;
  }

  await diffFileHandle.close();
};

export default writeDlcsDiff;
