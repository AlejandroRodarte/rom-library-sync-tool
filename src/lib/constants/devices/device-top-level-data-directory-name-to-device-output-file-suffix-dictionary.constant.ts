import type { DeviceTopLevelDataDirectoryName } from "../../types/devices/device-top-level-data-directory-name.type.js";
import type { DeviceOutputFileSuffix } from "../../types/devices/device-output-file-suffix.type.js";
import { DIFFS, FAILED, LISTS, LOGS } from "./device-top-level-data-directory-names.constants.js";
import { DIFF, FAILED as FAILED_SUFFIX, LIST, LOG } from "./device-output-file-suffixes.constants.js";

const DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY: {
  [T in DeviceTopLevelDataDirectoryName]: DeviceOutputFileSuffix;
} = {
  [LISTS]: LIST,
  [DIFFS]: DIFF,
  [FAILED]: FAILED_SUFFIX,
  [LOGS]: LOG,
};

export default DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY;
