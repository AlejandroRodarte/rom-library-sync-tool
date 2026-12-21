import { ALL_UPDATE_DIFF_ACTION_TYPES_SET } from "../../../constants/updates/all-update-diff-action-types.constant.js";
import type { UpdateDiffActionType } from "../../../types/classes/devices/generic-device/updates/update-diff-action-type.type.js";

const isUpdateDiffActionType = (s: string): s is UpdateDiffActionType =>
  ALL_UPDATE_DIFF_ACTION_TYPES_SET.has(s as UpdateDiffActionType);

export default isUpdateDiffActionType;
