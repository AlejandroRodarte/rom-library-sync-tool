import DIFF_LINE_SEPARATOR from "../../../../../../constants/diff-line-separator.constant.js";
import {
  ADD_DLC,
  DELETE_DLC,
} from "../../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import type { DlcDiffAction } from "../../../../../../types/classes/devices/generic-device/dlcs/dlc-diff-action.type.js";

const buildDlcDiffLineFromDlcDiffAction = (
  diffAction: DlcDiffAction,
): string => {
  switch (diffAction.type) {
    case ADD_DLC:
      return `${ADD_DLC}${DIFF_LINE_SEPARATOR}${diffAction.data.fs.type}${DIFF_LINE_SEPARATOR}${diffAction.data.subpath.parentFolder}/${diffAction.data.subpath.filename}`;
    case DELETE_DLC:
      return `${DELETE_DLC}${DIFF_LINE_SEPARATOR}${diffAction.data.fs.type}${DIFF_LINE_SEPARATOR}${diffAction.data.subpath}`;
  }
};

export default buildDlcDiffLineFromDlcDiffAction;
