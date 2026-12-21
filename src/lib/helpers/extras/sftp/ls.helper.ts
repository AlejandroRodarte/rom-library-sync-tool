import path from "path";
import Client from "ssh2-sftp-client";

import type { FileIOLsEntry } from "../../../interfaces/file-io-ls-entry.interface.js";
import list, {
  type ListError,
} from "../../wrappers/modules/ssh2-sftp-client/list.helper.js";
import type { LsMethodOpts } from "../../../interfaces/file-io.interface.js";

export type LsScanError = ListError;
export type LsError = LsScanError;

const ls = async (
  client: Client,
  dirpath: string,
  opts?: LsMethodOpts,
): Promise<[FileIOLsEntry[], undefined] | [undefined, LsError]> => {
  const lsOpts: Required<LsMethodOpts> = {
    maxDepth: 1,
  };

  if (opts)
    if (typeof opts.maxDepth !== "undefined") lsOpts.maxDepth = opts.maxDepth;

  const scan = async (
    dirpath: string,
    currentDepth: number,
  ): Promise<[FileIOLsEntry[], undefined] | [undefined, LsScanError]> => {
    const allEntries: FileIOLsEntry[] = [];

    const [entries, listError] = await list(client, dirpath);
    if (listError) return [undefined, listError];

    for (const entry of entries) {
      allEntries.push({
        name: entry.name,
        path: path.join(dirpath, entry.name),
        is: {
          file: entry.type === "-",
          dir: entry.type === "d",
          link: entry.type === "l",
        },
        depth: currentDepth,
      });

      if (entry.type === "d" && currentDepth < lsOpts.maxDepth) {
        const [recursiveEntries, scanError] = await scan(
          path.join(dirpath, entry.name),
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
