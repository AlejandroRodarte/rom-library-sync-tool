import path from "path";
import exists, {
  type ExistsError,
  type ExistsFalseResult,
} from "../../../../extras/fs/exists.helper.js";
import type {
  AddDirPayload,
  AddFilePayload,
  AddFileTypePayload,
  AddMethodError,
  DeleteDirPayload,
  DeleteFilePayload,
  DeleteMethodError,
  FileIO,
  MkdirMethodError,
} from "../../../../../interfaces/file-io.interface.js";
import environment from "../../../../../objects/environment.object.js";
import logger from "../../../../../objects/logger.object.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import type { DlcDiffAction } from "../../../../../types/classes/devices/generic-device/dlcs/dlc-diff-action.type.js";
import {
  ADD_DLC,
  DELETE_DLC,
} from "../../../../../constants/dlcs/dlc-diff-action-types.constants.js";

const fsExtras = {
  exists,
};

export type SyncDlcDiffActionError =
  | ExistsError
  | ExistsFalseResult["error"]
  | AddMethodError
  | DeleteMethodError
  | MkdirMethodError;

const syncDlcDiffAction = async (
  dlcDiffAction: DlcDiffAction,
  paths: { db: string; device: string },
  fileIO: FileIO,
): Promise<SyncDlcDiffActionError | undefined> => {
  switch (dlcDiffAction.type) {
    case ADD_DLC: {
      const dbDlcPath = path.join(
        paths.db,
        dlcDiffAction.data.subpath.parentFolder,
        dlcDiffAction.data.subpath.filename,
      );

      const [existsResult, existsError] = await fsExtras.exists(
        dlcDiffAction.data.fs.type,
        dbDlcPath,
        READ,
      );

      if (existsError) return existsError;
      if (!existsResult.exists) return existsResult.error;

      const deviceDlcParentFolderPath = path.join(
        paths.device,
        dlcDiffAction.data.subpath.parentFolder,
      );
      const deviceDlcPath = path.join(
        deviceDlcParentFolderPath,
        dlcDiffAction.data.subpath.filename,
      );

      if (!environment.options.simulate.sync) {
        const [, mkdirError] = await fileIO.mkdir(deviceDlcParentFolderPath);
        if (mkdirError) return mkdirError;
      }

      const commonArgs: Omit<AddFileTypePayload, "type" | "opts"> = {
        srcPath: dbDlcPath,
        dstPath: deviceDlcPath,
      };

      let addError: AddMethodError | undefined;

      switch (dlcDiffAction.data.fs.type) {
        case FILE: {
          const args: AddFilePayload = {
            ...commonArgs,
            type: FILE,
            opts: {
              overwrite: false,
            },
          };

          logger.info(
            `===== Adding DLC File =====`,
            `Database DLC filepath: ${dbDlcPath}`,
            `Device DLC filepath: ${deviceDlcPath}`,
          );

          if (!environment.options.simulate.sync)
            addError = await fileIO.add(args);
          break;
        }
        case DIR: {
          const args: AddDirPayload = {
            ...commonArgs,
            type: DIR,
            opts: {
              overwrite: false,
              recursive: true,
            },
          };

          logger.info(
            `===== Adding DLC Directory =====`,
            `Database DLC dirpath: ${dbDlcPath}`,
            `Device DLC dirpath: ${deviceDlcPath}`,
          );

          if (!environment.options.simulate.sync)
            addError = await fileIO.add(args);
          break;
        }
      }

      if (addError) return addError;
      break;
    }
    case DELETE_DLC: {
      const deviceDlcPath = path.join(paths.device, dlcDiffAction.data.subpath);

      let deleteError: DeleteMethodError | undefined;

      switch (dlcDiffAction.data.fs.type) {
        case FILE: {
          const args: DeleteFilePayload = {
            type: FILE,
            path: deviceDlcPath,
            opts: { mustExist: false },
          };

          logger.info(
            `===== Deleting DLC File =====`,
            `Device DLC filepath: ${deviceDlcPath}`,
          );

          if (!environment.options.simulate.sync)
            deleteError = await fileIO.delete(args);
          break;
        }
        case DIR: {
          const args: DeleteDirPayload = {
            type: DIR,
            path: deviceDlcPath,
            opts: { mustExist: false, recursive: true },
          };

          logger.info(
            `===== Deleting DLC Directory =====`,
            `Device DLC dirpath: ${deviceDlcPath}`,
          );

          if (!environment.options.simulate.sync)
            deleteError = await fileIO.delete(args);
          break;
        }
      }

      if (deleteError) return deleteError;
      break;
    }
  }
};

export default syncDlcDiffAction;
