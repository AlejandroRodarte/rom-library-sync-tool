import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";
import writeLines, {
  type WriteLinesError,
} from "../../../../extras/fs/write-lines.helper.js";

export type WriteScrappedRomsFileError =
  OpenFileForWritingError | WriteLinesError;

const writeScrappedRomsFile = async (
  consoles: Consoles,
  filePath: string,
): Promise<WriteScrappedRomsFileError | undefined> => {
  const [fileHandle, fileError] = await openFileForWriting(filePath, {
    overwrite: true,
  });
  if (fileError) return fileError;

  let lines: string[] = [];

  for (const [consoleName, konsole] of consoles) {
    lines.push(`%%%%% Scrapped titles found from console ${consoleName} %%%%%`);
    for (const [titleName, title] of konsole.scrappedTitles) {
      lines.push(`===== Title: ${titleName} =====`);
      for (const [, game] of title.games)
        lines.push(
          ...game.roms
            .values()
            .map((rom) => rom.filename)
            .toArray(),
        );
    }
  }

  const writeLinesError = await writeLines(fileHandle, lines, "utf8");

  if (writeLinesError) {
    await fileHandle.close();
    return writeLinesError;
  }

  logger.info(`Successfully wrote scrapped ROMs file at ${filePath}.`);
  await fileHandle.close();
};

export default writeScrappedRomsFile;
