import DIFF_LINE_SEPARATOR from "../../../../../../constants/diff-line-separator.constant.js";
import {
  ADD_UPDATE,
  DELETE_UPDATE,
} from "../../../../../../constants/updates/update-diff-action-types.constants.js";
import type { UpdateDiffAction } from "../../../../../../types/classes/devices/generic-device/updates/update-diff-action.type.js";

const buildUpdateDiffLineFromUpdateDiffAction = (
  diffAction: UpdateDiffAction,
): string => {
  switch (diffAction.type) {
    case ADD_UPDATE:
      return `${ADD_UPDATE}${DIFF_LINE_SEPARATOR}${diffAction.data.fs.type}${DIFF_LINE_SEPARATOR}${diffAction.data.subpath.parentFolder}/${diffAction.data.subpath.filename}`;
    case DELETE_UPDATE:
      return `${DELETE_UPDATE}${DIFF_LINE_SEPARATOR}${diffAction.data.fs.type}${DIFF_LINE_SEPARATOR}${diffAction.data.subpath}`;
  }
};

export default buildUpdateDiffLineFromUpdateDiffAction;
