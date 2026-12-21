import AppBadTypeError from "../../../../../../classes/errors/app-bad-type-error.class.js";
import AppNotFoundError from "../../../../../../classes/errors/app-not-found-error.class.js";
import AppValidationError from "../../../../../../classes/errors/app-validation-error.class.js";
import { ALL_ROM_FS_TYPES_SET } from "../../../../../../constants/roms/all-rom-fs-types.constant.js";
import { ALL_UPDATE_DIFF_ACTION_TYPES_SET } from "../../../../../../constants/updates/all-update-diff-action-types.constant.js";
import {
  ADD_UPDATE,
  DELETE_UPDATE,
} from "../../../../../../constants/updates/update-diff-action-types.constants.js";
import type { UpdateDiffAction } from "../../../../../../types/classes/devices/generic-device/updates/update-diff-action.type.js";
import isRomFsType from "../../../../../typescript/guards/is-rom-fs-type.helper.js";
import isUpdateDiffActionType from "../../../../../typescript/guards/is-update-diff-action.type.helper.js";

export type BuildUpdateDiffActionFromUpdateDiffLineError =
  AppValidationError | AppNotFoundError | AppBadTypeError;

const buildUpdateDiffActionFromUpdateDiffLine = (
  diffLine: string,
):
  | [UpdateDiffAction, undefined]
  | [undefined, BuildUpdateDiffActionFromUpdateDiffLineError] => {
  const action = diffLine.split("|");

  if (action.length !== 3)
    return [
      undefined,
      new AppValidationError(
        `Error procesing action ${action}. It should be a string made up of three substrings separated by a pipe (|) symbol.`,
      ),
    ];

  const [updateActionType, updateFsType, updateSubpath] = action;
  if (!updateActionType || !updateFsType || !updateSubpath)
    return [
      undefined,
      new AppNotFoundError(
        `Error processing diff line ${diffLine}. It lacks either the action type, filesystem type, and/or the update subpath.`,
      ),
    ];

  if (!isUpdateDiffActionType(updateActionType))
    return [
      undefined,
      new AppBadTypeError(
        `Action type ${updateActionType} is not valid. It must be one of the following: ${ALL_UPDATE_DIFF_ACTION_TYPES_SET.keys().toArray().join(", ")}.`,
      ),
    ];

  if (!isRomFsType(updateFsType))
    return [
      undefined,
      new AppBadTypeError(
        `Update filesystem type ${updateFsType} is not valid. It must be one of the following. ${ALL_ROM_FS_TYPES_SET.keys().toArray().join(", ")}.`,
      ),
    ];

  const updateSubpathSegments = updateSubpath.split("/");

  if (updateSubpathSegments.length !== 2)
    return [
      undefined,
      new AppValidationError(
        `Update subpath must be made of exactly two elements: the update's parent folder, and the update's filename (or dirname).`,
      ),
    ];

  const [updateParentFolder, updateFilename] = updateSubpathSegments;
  if (!updateParentFolder || !updateFilename)
    return [
      undefined,
      new AppNotFoundError(
        `Update subpath lacks parent folder and/or filename (or dirname).`,
      ),
    ];

  switch (updateActionType) {
    case ADD_UPDATE:
      return [
        {
          type: ADD_UPDATE,
          data: {
            subpath: {
              parentFolder: updateParentFolder,
              filename: updateFilename,
            },
            fs: { type: updateFsType },
          },
        },
        undefined,
      ];
    case DELETE_UPDATE:
      return [
        {
          type: DELETE_UPDATE,
          data: { subpath: updateSubpath, fs: { type: updateFsType } },
        },
        undefined,
      ];
  }
};

export default buildUpdateDiffActionFromUpdateDiffLine;
