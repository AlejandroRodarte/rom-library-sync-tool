import { LIST, DIFF, FAILED, LOG } from "./device-output-file-suffixes.constants.js";

const ALL_DEVICE_OUTPUT_FILE_SUFFIXES = [LIST, DIFF, FAILED, LOG] as const;

export const ALL_PRIMITIVE_MODE_OUTPUT_FILE_SUFFIXES_SET: ReadonlySet<
  (typeof ALL_DEVICE_OUTPUT_FILE_SUFFIXES)[number]
> = new Set(ALL_DEVICE_OUTPUT_FILE_SUFFIXES);

export default ALL_DEVICE_OUTPUT_FILE_SUFFIXES;
