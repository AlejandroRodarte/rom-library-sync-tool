import type { DeviceTopLevelDataDirectoryName } from "../../types/devices/device-top-level-data-directory-name.type.js";
import type { PrimitiveModeName } from "../../types/modes/primitive-mode-name.type.js";
import {
  DIFFS,
  FAILED,
  LISTS,
} from "../devices/device-top-level-data-directory-names.constants.js";
import { DIFF, LIST, SYNC } from "./mode-names.constants.js";

const PRIMITIVE_MODE_NAME_TO_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_DICTIONARY: {
  [T in PrimitiveModeName]: DeviceTopLevelDataDirectoryName;
} = {
  [LIST]: LISTS,
  [DIFF]: DIFFS,
  [SYNC]: FAILED,
};

export default PRIMITIVE_MODE_NAME_TO_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_DICTIONARY;
