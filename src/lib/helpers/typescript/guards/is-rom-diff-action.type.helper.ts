import { ALL_ROM_DIFF_ACTION_TYPES_SET } from "../../../constants/roms/all-rom-diff-action-types.constant.js";
import type { RomDiffActionType } from "../../../types/classes/devices/generic-device/roms/rom-diff-action-type.type.js";

const isRomDiffActionType = (s: string): s is RomDiffActionType =>
  ALL_ROM_DIFF_ACTION_TYPES_SET.has(s as RomDiffActionType);

export default isRomDiffActionType;
