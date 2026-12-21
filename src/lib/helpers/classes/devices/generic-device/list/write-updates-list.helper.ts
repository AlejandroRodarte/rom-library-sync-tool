import type { WriteUpdatesListOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-updates-list-operation.interface.js";
import type {
  FileIO,
  LsMethodError,
} from "../../../../../interfaces/file-io.interface.js";
import openFileForWriting, {
  type OpenFileForWritingError,
} from "../../../../extras/fs/open-file-for-writing.helper.js";
import writeLines, {
  type WriteLinesError,
} from "../../../../extras/fs/write-lines.helper.js";

export type WriteUpdatesListError =
  LsMethodError | OpenFileForWritingError | WriteLinesError;

const writeUpdatesList = async (
  op: WriteUpdatesListOperation,
  ls: FileIO["ls"],
): Promise<WriteUpdatesListError | undefined> => {
  const [lsEntries, lsError] = await ls(op.paths.device.dir, { maxDepth: 2 });
  if (lsError) return lsError;

  const depth2LsEntriesSubpaths = lsEntries
    .filter((e) => e.depth === 2)
    .map((e) => {
      const fullPathSegments = e.path.split("/");
      return [fullPathSegments.at(-2), fullPathSegments.at(-1)].join("/");
    });

  const [listFileHandle, openListFileError] = await openFileForWriting(
    op.paths.project.file,
    { overwrite: true },
  );
  if (openListFileError) return openListFileError;

  const writeLinesError = await writeLines(
    listFileHandle,
    depth2LsEntriesSubpaths,
  );

  if (writeLinesError) {
    await listFileHandle.close();
    return writeLinesError;
  }

  await listFileHandle.close();
};

export default writeUpdatesList;
