import fs from "node:fs/promises";

import UnknownError from "../../../../classes/errors/unknown-error.class.js";
import typeGuards from "../../../typescript/guards/index.js";
import FileIOExistsError from "../../../../classes/errors/file-io-exists-error.class.js";
import FileIONotFoundError from "../../../../classes/errors/file-io-not-found-error.class.js";
import FileIOUnauthorizedError from "../../../../classes/errors/file-io-unauthorized-error.class.js";
import FileIOBadTypeError from "../../../../classes/errors/file-io-bad-type-error.class.js";
import FileIOStorageFullError from "../../../../classes/errors/file-io-storage-full-error.class.js";
import FileIOBadPathError from "../../../../classes/errors/file-io-bad-path-error.class.js";

export type MkdirError =
  | UnknownError
  | FileIOExistsError
  | FileIONotFoundError
  | FileIOUnauthorizedError
  | FileIOBadTypeError
  | FileIOStorageFullError
  | FileIOBadPathError;

const mkdir = async (
  ...args: Parameters<typeof fs.mkdir>
): Promise<
  [Awaited<ReturnType<typeof fs.mkdir>>, undefined] | [undefined, MkdirError]
> => {
  const [path] = args;

  try {
    const result = await fs.mkdir(...args);
    return [result, undefined];
  } catch (e: unknown) {
    if (!typeGuards.isErrnoException(e))
      return [
        undefined,
        new UnknownError(
          `An unknown error happened while making directory at ${path}.`,
        ),
      ];

    switch (e.code) {
      case "EEXIST":
        return [
          undefined,
          new FileIOExistsError(`Target directory at ${path} already exists.`),
        ];
      case "ENOENT":
        return [
          undefined,
          new FileIONotFoundError(
            `One or more parent folders on path ${path} do not exist.`,
          ),
        ];
      case "EACCES":
      case "EPERM":
        return [
          undefined,
          new FileIOUnauthorizedError(
            `This application is not authorized to make directory at ${path}.`,
          ),
        ];
      case "ENOTDIR":
        return [
          undefined,
          new FileIOBadTypeError(
            `One of the components of path ${path} is not a directory.`,
          ),
        ];
      case "ENOSPC":
        return [
          undefined,
          new FileIOStorageFullError(
            `Filesystem is out of space to make directory at ${path}.`,
          ),
        ];
      case "EROFS":
        return [
          undefined,
          new FileIOUnauthorizedError(
            `Target path ${path} is located on a filesystem that is mounted as read-only.`,
          ),
        ];
      case "ENAMETOOLONG":
        return [
          undefined,
          new FileIOBadPathError(
            `Target path ${path} is too long and has reached the filesystem limit.`,
          ),
        ];
      default:
        return [
          undefined,
          new UnknownError(
            `Something bad happened while making directory at ${path}. Error code: ${e.code}`,
          ),
        ];
    }
  }
};

export default mkdir;
