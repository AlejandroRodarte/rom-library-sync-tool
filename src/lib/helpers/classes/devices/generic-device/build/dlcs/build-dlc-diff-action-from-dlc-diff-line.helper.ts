import AppBadTypeError from "../../../../../../classes/errors/app-bad-type-error.class.js";
import AppNotFoundError from "../../../../../../classes/errors/app-not-found-error.class.js";
import AppValidationError from "../../../../../../classes/errors/app-validation-error.class.js";
import { ALL_DLC_DIFF_ACTION_TYPES_SET } from "../../../../../../constants/dlcs/all-dlc-diff-action-types.constant.js";
import {
  ADD_DLC,
  DELETE_DLC,
} from "../../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import { ALL_ROM_FS_TYPES_SET } from "../../../../../../constants/roms/all-rom-fs-types.constant.js";
import type { DlcDiffAction } from "../../../../../../types/classes/devices/generic-device/dlcs/dlc-diff-action.type.js";
import isDlcDiffActionType from "../../../../../typescript/guards/is-dlc-diff-action.type.helper.js";
import isRomFsType from "../../../../../typescript/guards/is-rom-fs-type.helper.js";

export type BuildDlcDiffActionFromDlcDiffLineError =
  AppValidationError | AppNotFoundError | AppBadTypeError;

const buildDlcDiffActionFromDlcDiffLine = (
  diffLine: string,
):
  | [DlcDiffAction, undefined]
  | [undefined, BuildDlcDiffActionFromDlcDiffLineError] => {
  const action = diffLine.split("|");

  if (action.length !== 3)
    return [
      undefined,
      new AppValidationError(
        `Error procesing action ${action}. It should be a string made up of three substrings separated by a pipe (|) symbol.`,
      ),
    ];

  const [dlcActionType, dlcFsType, dlcSubpath] = action;
  if (!dlcActionType || !dlcFsType || !dlcSubpath)
    return [
      undefined,
      new AppNotFoundError(
        `Error processing diff line ${diffLine}. It lacks either the action type, filesystem type, and/or the DLC subpath.`,
      ),
    ];

  if (!isDlcDiffActionType(dlcActionType))
    return [
      undefined,
      new AppBadTypeError(
        `Action type ${dlcActionType} is not valid. It must be one of the following: ${ALL_DLC_DIFF_ACTION_TYPES_SET.keys().toArray().join(", ")}.`,
      ),
    ];

  if (!isRomFsType(dlcFsType))
    return [
      undefined,
      new AppBadTypeError(
        `DLC filesystem type ${dlcFsType} is not valid. It must be one of the following. ${ALL_ROM_FS_TYPES_SET.keys().toArray().join(", ")}.`,
      ),
    ];

  const dlcSubpathSegments = dlcSubpath.split("/");

  if (dlcSubpathSegments.length !== 2)
    return [
      undefined,
      new AppValidationError(
        `DLC subpath must be made of exactly two elements: the DLC's parent folder, and the DLC's filename (or dirname).`,
      ),
    ];

  const [dlcParentFolder, dlcFilename] = dlcSubpathSegments;
  if (!dlcParentFolder || !dlcFilename)
    return [
      undefined,
      new AppNotFoundError(
        `DLC subpath lacks parent folder and/or filename (or dirname).`,
      ),
    ];

  switch (dlcActionType) {
    case ADD_DLC:
      return [
        {
          type: ADD_DLC,
          data: {
            subpath: {
              parentFolder: dlcParentFolder,
              filename: dlcFilename,
            },
            fs: { type: dlcFsType },
          },
        },
        undefined,
      ];
    case DELETE_DLC:
      return [
        {
          type: DELETE_DLC,
          data: { subpath: dlcSubpath, fs: { type: dlcFsType } },
        },
        undefined,
      ];
  }
};

export default buildDlcDiffActionFromDlcDiffLine;
