import path from "path";
import type { FileIOLsEntry } from "../../../interfaces/file-io-ls-entry.interface.js";
import readdir, {
  type ReaddirError,
} from "../../wrappers/modules/fs/readdir.helper.js";
import type { LsMethodOpts } from "../../../interfaces/file-io.interface.js";

export type LsScanError = ReaddirError;
export type LsError = LsScanError;

const ls = async (
  dirpath: string,
  opts?: LsMethodOpts,
): Promise<[FileIOLsEntry[], undefined] | [undefined, LsError]> => {
  const lsOpts: Required<LsMethodOpts> = {
    maxDepth: 1,
  };

  if (opts)
    if (typeof opts.maxDepth !== "undefined") lsOpts.maxDepth = opts?.maxDepth;

  const scan = async (
    dirpath: string,
    currentDepth: number,
  ): Promise<[FileIOLsEntry[], undefined] | [undefined, LsScanError]> => {
    const allEntries: FileIOLsEntry[] = [];

    const [entries, readdirError] = await readdir(dirpath, {
      withFileTypes: true,
      encoding: "buffer",
    });

    if (readdirError) return [undefined, readdirError];

    for (const entry of entries) {
      allEntries.push({
        name: entry.name.toString(),
        path: path.join(dirpath, entry.name.toString()),
        is: {
          file: entry.isFile(),
          dir: entry.isDirectory(),
          link: entry.isSymbolicLink(),
        },
        depth: currentDepth,
      });

      if (entry.isDirectory() && currentDepth < lsOpts.maxDepth) {
        const [recursiveEntries, scanError] = await scan(
          path.join(dirpath, entry.name.toString()),
          currentDepth + 1,
        );
        if (scanError) return [undefined, scanError];
        allEntries.push(...recursiveEntries);
      }
    }

    return [allEntries, undefined];
  };

  return await scan(dirpath, 1);
};

export default ls;
