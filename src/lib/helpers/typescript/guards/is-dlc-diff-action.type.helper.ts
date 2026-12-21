import { ALL_DLC_DIFF_ACTION_TYPES_SET } from "../../../constants/dlcs/all-dlc-diff-action-types.constant.js";
import type { DlcDiffActionType } from "../../../types/classes/devices/generic-device/dlcs/dlc-diff-action-type.type.js";

const isDlcDiffActionType = (s: string): s is DlcDiffActionType =>
  ALL_DLC_DIFF_ACTION_TYPES_SET.has(s as DlcDiffActionType);

export default isDlcDiffActionType;
