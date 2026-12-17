import type ALL_DEVICE_OUTPUT_FILE_SUFFIXES from "../../constants/devices/all-device-output-file-suffixes.constant.js";

export type DeviceOutputFileSuffix =
  (typeof ALL_DEVICE_OUTPUT_FILE_SUFFIXES)[number];
