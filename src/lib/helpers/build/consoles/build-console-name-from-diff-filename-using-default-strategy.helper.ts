import DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY from "../../../constants/devices/device-top-level-data-directory-name-to-device-output-file-suffix-dictionary.constant.js";
import { DIFFS } from "../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { ConsoleName } from "../../../types/consoles/console-name.type.js";
import isConsoleName from "../../typescript/guards/is-console-name.helper.js";

const buildConsoleNameFromDiffFilenameUsingDefaultStrategy = (
  diffFilename: string,
): ConsoleName | null => {
  if (
    !diffFilename.includes(
      `.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
    )
  )
    return null;

  const [consoleName] = diffFilename.split(".");
  if (!consoleName || !isConsoleName(consoleName)) return null;

  return consoleName;
};

export default buildConsoleNameFromDiffFilenameUsingDefaultStrategy;
