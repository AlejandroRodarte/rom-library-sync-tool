import { DIFFS, LISTS } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DIFF_LINE_SEPARATOR from "../../../../../constants/diff-line-separator.constant.js";
import {
  ADD_ROM,
  DELETE_ROM,
} from "../../../../../constants/roms/rom-diff-action-types.constants.js";
import type { WriteRomsDiffOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-roms-diff-operation.interface.js";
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

export type WriteRomsDiffError =
  ReadUTF8LinesError | OpenFileForWritingError | WriteLinesError;

const fsExtras = {
  readUTF8Lines,
  openFileForWriting,
  writeLines,
};

const writeRomsDiff = async (
  op: WriteRomsDiffOperation,
): Promise<WriteRomsDiffError | undefined> => {
  const [oldRomFilenames, listFileReadError] = await fsExtras.readUTF8Lines(
    op.paths.project[LISTS].file,
  );

  if (listFileReadError) return listFileReadError;

  const [diffFileHandle, diffFileOpenError] = await fsExtras.openFileForWriting(
    op.paths.project[DIFFS].file,
    { overwrite: true },
  );
  if (diffFileOpenError) return diffFileOpenError;

  const newRomFilenames = op.console.games.selected
    .values()
    .reduce<string[]>((pv, cv) => {
      pv.push(
        ...cv.selectedRoms
          .values()
          .filter((rom) => rom.existsInFilesystem)
          .map((rom) => rom.filename)
          .toArray(),
      );
      return pv;
    }, []);

  const sets = buildLineSetsToAddAndDeleteFromOldAndNewLists(
    oldRomFilenames,
    newRomFilenames,
  );

  logger.debug(
    `ROM filenames to add: ${sets.add.size}.`,
    `ROM filenames to delete: ${sets.delete.size}.`,
  );

  let lines: string[] = [];

  for (const romFilenameToAdd of sets.add) {
    const romToAdd = op.console.roms.all.get(romFilenameToAdd);
    if (!romToAdd) continue;
    const line = `${ADD_ROM}${DIFF_LINE_SEPARATOR}${romToAdd.fstype}${DIFF_LINE_SEPARATOR}${romToAdd.filename}`;
    lines.push(line);
  }

  for (const romFilenameToDelete of sets.delete) {
    const romToDelete = op.console.roms.all.get(romFilenameToDelete);
    if (!romToDelete) continue;
    const line = `${DELETE_ROM}${DIFF_LINE_SEPARATOR}${romToDelete.fstype}${DIFF_LINE_SEPARATOR}${romToDelete.filename}`;
    lines.push(line);
  }

  const writeError = await fsExtras.writeLines(diffFileHandle, lines);

  if (writeError) {
    await diffFileHandle.close();
    return writeError;
  }

  await diffFileHandle.close();
};

export default writeRomsDiff;
