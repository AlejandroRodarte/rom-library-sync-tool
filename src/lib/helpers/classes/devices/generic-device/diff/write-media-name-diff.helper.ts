import { DIFFS, LISTS } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DIFF_LINE_SEPARATOR from "../../../../../constants/diff-line-separator.constant.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import {
  ADD_MEDIA,
  DELETE_MEDIA,
} from "../../../../../constants/media/media-diff-action-types.constants.js";
import type { WriteMediaNameDiffOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-media-name-diff-operation.interface.js";
import logger from "../../../../../objects/logger.object.js";
import buildLineSetsToAddAndDeleteFromOldAndNewLists from "../../../../build/build-line-sets-to-add-and-delete-from-old-and-new-lists.helper.js";
import buildBasenameAndExtensionFromFilename from "../../../../build/fs/build-basename-and-extension-from-filename.helper.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";
import readUTF8Lines, {
  type ReadUTF8LinesError,
} from "../../../../extras/fs/read-utf8-lines.helper.js";
import writeLines, {
  type WriteLinesError,
} from "../../../../extras/fs/write-lines.helper.js";

const fsExtras = {
  readUTF8Lines,
  openFileForWriting,
  writeLines,
};

export type WriteMediaNameDiff =
  ReadUTF8LinesError | OpenFileForWritingError | WriteLinesError;

const writeMediaNameDiff = async (op: WriteMediaNameDiffOperation) => {
  const [oldFilenames, listFileReadError] = await fsExtras.readUTF8Lines(
    op.paths.project[LISTS].file,
  );
  if (listFileReadError) return listFileReadError;

  const [diffFileHandle, diffFileOpenError] = await fsExtras.openFileForWriting(
    op.paths.project[DIFFS].file,
    { overwrite: true },
  );
  if (diffFileOpenError) return diffFileOpenError;

  const oldGameNames = [
    ...new Set(
      oldFilenames.map((filename) => {
        const { basename } = buildBasenameAndExtensionFromFilename(filename);
        return basename;
      }),
    ),
  ];

  const newGameNames = [...new Set(op.console.games.selected.keys().toArray())];

  const sets = buildLineSetsToAddAndDeleteFromOldAndNewLists(
    oldGameNames,
    newGameNames,
  );

  logger.debug(
    `Game names to possibly add media for: ${sets.add.size}.`,
    `Game names to posibly delete media from: ${sets.delete.size}`,
  );
  logger.debug(
    `NOTE: remember that not all ROMs have media associated to them.`,
  );

  let lines: string[] = [];

  let addMediaCounter = 0;
  let deleteMediaCounter = 0;

  for (const gameNameToAdd of sets.add) {
    const game = op.console.games.all.get(gameNameToAdd);
    if (!game) continue;

    const hasMediaName = game.hasMediaName(op.media.name);
    if (!hasMediaName) continue;

    const mediaEntries = game.getMediaEntries(op.media.name);
    if (!mediaEntries) continue;

    for (const mediaEntry of mediaEntries) {
      let line: string;

      switch (mediaEntry.type) {
        case FILE:
          const mediaFilename = `${gameNameToAdd}.${mediaEntry.file.type}`;
          line = `${ADD_MEDIA}${DIFF_LINE_SEPARATOR}${FILE}${DIFF_LINE_SEPARATOR}${mediaFilename}`;
          break;
        case DIR:
          line = `${ADD_MEDIA}${DIFF_LINE_SEPARATOR}${DIR}${DIFF_LINE_SEPARATOR}${gameNameToAdd}`;
          break;
      }

      lines.push(line);
      addMediaCounter++;
    }
  }

  for (const gameNameToDelete of sets.delete) {
    const mediaEntries = op.console.games.all
      .get(gameNameToDelete)
      ?.getMediaEntries(op.media.name);
    if (!mediaEntries) continue;

    for (const mediaEntry of mediaEntries) {
      let line: string;

      switch (mediaEntry.type) {
        case FILE:
          const mediaFilename = `${gameNameToDelete}.${mediaEntry.file.type}`;
          line = `${DELETE_MEDIA}${DIFF_LINE_SEPARATOR}${FILE}${DIFF_LINE_SEPARATOR}${mediaFilename}`;
          break;
        case DIR:
          line = `${DELETE_MEDIA}${DIFF_LINE_SEPARATOR}${DIR}${DIFF_LINE_SEPARATOR}${gameNameToDelete}`;
      }

      lines.push(line);
      deleteMediaCounter++;
    }
  }

  logger.debug(
    `Actual media entries to add: ${addMediaCounter}.`,
    `Actual media entries to delete: ${deleteMediaCounter}.`,
  );

  const writeError = await fsExtras.writeLines(diffFileHandle, lines);

  if (writeError) {
    await diffFileHandle.close();
    return writeError;
  }

  await diffFileHandle.close();
};

export default writeMediaNameDiff;
