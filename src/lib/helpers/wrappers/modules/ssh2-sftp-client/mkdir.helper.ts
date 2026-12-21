import Client from "ssh2-sftp-client";
import UnknownError from "../../../../classes/errors/unknown-error.class.js";
import typeGuards from "../../../typescript/guards/index.js";
import FileIOConnectionError from "../../../../classes/errors/file-io-connection-error.class.js";
import FileIOBadCredentialsError from "../../../../classes/errors/file-io-bad-credentials-error.class.js";
import FileIOBadPathError from "../../../../classes/errors/file-io-bad-path-error.class.js";
import FileIOExistsError from "../../../../classes/errors/file-io-exists-error.class.js";
import FileIONotFoundError from "../../../../classes/errors/file-io-not-found-error.class.js";
import FileIOUnauthorizedError from "../../../../classes/errors/file-io-unauthorized-error.class.js";
import FileIOBadTypeError from "../../../../classes/errors/file-io-bad-type-error.class.js";
import FileIOStorageFullError from "../../../../classes/errors/file-io-storage-full-error.class.js";

export type MkdirError =
  | UnknownError
  | FileIOConnectionError
  | FileIOBadCredentialsError
  | FileIOBadPathError
  | FileIOExistsError
  | FileIONotFoundError
  | FileIOUnauthorizedError
  | FileIOBadTypeError
  | FileIOStorageFullError;

const mkdir = async (
  client: Client,
  ...args: Parameters<typeof client.mkdir>
): Promise<
  | [Awaited<ReturnType<typeof client.mkdir>>, undefined]
  | [undefined, MkdirError]
> => {
  const [remoteDirpath] = args;

  try {
    const result = await client.mkdir(...args);
    return [result, undefined];
  } catch (e: unknown) {
    if (!typeGuards.isSftpError(e))
      return [
        undefined,
        new UnknownError(
          `An unknown error happened while making directory on remote dirpath ${remoteDirpath}.`,
        ),
      ];

    switch (e.code) {
      case "ERR_NOT_CONNECTED":
        return [
          undefined,
          new FileIOConnectionError(
            `Client is not connected. Unable to make remote directory at ${remoteDirpath}.`,
          ),
        ];
      case "ERR_BAD_AUTH":
        return [
          undefined,
          new FileIOBadCredentialsError(
            `Client suffers from bad/faulty authentication and credentials.`,
          ),
        ];
      case "ERR_BAD_PATH":
        return [
          undefined,
          new FileIOBadPathError(
            `Remote dirpath ${remoteDirpath} is faulty and badly created.`,
          ),
        ];
      case "EEXIST":
        return [
          undefined,
          new FileIOExistsError(
            `Target remote dirpath ${remoteDirpath} already exists.`,
          ),
        ];
      case "ENOENT":
        return [
          undefined,
          new FileIONotFoundError(
            `One or more parent folder on remote dirpath ${remoteDirpath} do not exist.`,
          ),
        ];
      case "EACCES":
      case "EPERM":
        return [
          undefined,
          new FileIOUnauthorizedError(
            `This application lacks the privileges to create a remote directory at ${remoteDirpath}.`,
          ),
        ];
      case "ENOTDIR":
        return [
          undefined,
          new FileIOBadTypeError(
            `One of the components in remote dirpath ${remoteDirpath} is not a directory.`,
          ),
        ];
      case "ENOSPC":
        return [
          undefined,
          new FileIOStorageFullError(
            `Remote filesystem is out of space. Can not create remote directory at ${remoteDirpath}.`,
          ),
        ];
      case "EROFS":
        return [
          undefined,
          new FileIOUnauthorizedError(
            `Remote target path ${remoteDirpath} is located on a filesystem that has been mounted as read-only.`,
          ),
        ];
      case "ENAMETOOLONG":
        return [
          undefined,
          new FileIOBadPathError(
            `Remote target path ${remoteDirpath} is too long and has exceeded the filesystem's allowed length.`,
          ),
        ];
      default:
        return [
          undefined,
          new UnknownError(
            `Something went wrong when making directory on remote dirpath ${remoteDirpath}. Error code: ${e.code}.`,
          ),
        ];
    }
  }
};

export default mkdir;
