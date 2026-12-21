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
import type { UpdateDiffAction } from "../../../../../types/classes/devices/generic-device/updates/update-diff-action.type.js";
import {
  ADD_UPDATE,
  DELETE_UPDATE,
} from "../../../../../constants/updates/update-diff-action-types.constants.js";

const fsExtras = {
  exists,
};

export type SyncUpdateDiffActionError =
  | ExistsError
  | ExistsFalseResult["error"]
  | AddMethodError
  | DeleteMethodError
  | MkdirMethodError;

const syncUpdateDiffAction = async (
  updateDiffAction: UpdateDiffAction,
  paths: { db: string; device: string },
  fileIO: FileIO,
): Promise<SyncUpdateDiffActionError | undefined> => {
  switch (updateDiffAction.type) {
    case ADD_UPDATE: {
      const dbUpdatePath = path.join(
        paths.db,
        updateDiffAction.data.subpath.parentFolder,
        updateDiffAction.data.subpath.filename,
      );

      const [existsResult, existsError] = await fsExtras.exists(
        updateDiffAction.data.fs.type,
        dbUpdatePath,
        READ,
      );

      if (existsError) return existsError;
      if (!existsResult.exists) return existsResult.error;

      const deviceUpdateParentFolderPath = path.join(
        paths.device,
        updateDiffAction.data.subpath.parentFolder,
      );
      const deviceUpdatePath = path.join(
        deviceUpdateParentFolderPath,
        updateDiffAction.data.subpath.filename,
      );

      if (!environment.options.simulate.sync) {
        const [, mkdirError] = await fileIO.mkdir(deviceUpdateParentFolderPath);
        if (mkdirError) return mkdirError;
      }

      const commonArgs: Omit<AddFileTypePayload, "type" | "opts"> = {
        srcPath: dbUpdatePath,
        dstPath: deviceUpdatePath,
      };

      let addError: AddMethodError | undefined;

      switch (updateDiffAction.data.fs.type) {
        case FILE: {
          const args: AddFilePayload = {
            ...commonArgs,
            type: FILE,
            opts: {
              overwrite: false,
            },
          };

          logger.info(
            `===== Adding Update File =====`,
            `Database Update filepath: ${dbUpdatePath}`,
            `Device Update filepath: ${deviceUpdatePath}`,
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
            `===== Adding Update Directory =====`,
            `Database Update dirpath: ${dbUpdatePath}`,
            `Device Update dirpath: ${deviceUpdatePath}`,
          );

          if (!environment.options.simulate.sync)
            addError = await fileIO.add(args);
          break;
        }
      }

      if (addError) return addError;
      break;
    }
    case DELETE_UPDATE: {
      const deviceUpdatePath = path.join(
        paths.device,
        updateDiffAction.data.subpath,
      );

      let deleteError: DeleteMethodError | undefined;

      switch (updateDiffAction.data.fs.type) {
        case FILE: {
          const args: DeleteFilePayload = {
            type: FILE,
            path: deviceUpdatePath,
            opts: { mustExist: false },
          };

          logger.info(
            `===== Deleting Update File =====`,
            `Device Update filepath: ${deviceUpdatePath}`,
          );

          if (!environment.options.simulate.sync)
            deleteError = await fileIO.delete(args);
          break;
        }
        case DIR: {
          const args: DeleteDirPayload = {
            type: DIR,
            path: deviceUpdatePath,
            opts: { mustExist: false, recursive: true },
          };

          logger.info(
            `===== Deleting Update Directory =====`,
            `Device Update dirpath: ${deviceUpdatePath}`,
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

export default syncUpdateDiffAction;
