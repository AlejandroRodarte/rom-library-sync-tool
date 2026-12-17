import {
  DIFF,
  DIFF_SYNC,
  LIST,
  LIST_DIFF,
  LIST_DIFF_SYNC,
  SYNC,
} from "../../../constants/modes/mode-names.constants.js";
import type { ModeName } from "../../../types/modes/mode-name.type.js";

const deviceNamesFromModes = (
  mode: ModeName,
  modeDeviceNames: {
    list: ReadonlySet<string>;
    diff: ReadonlySet<string>;
    sync: ReadonlySet<string>;
  },
): ReadonlySet<string> => {
  let deviceNames: ReadonlySet<string>;

  switch (mode) {
    case LIST: {
      deviceNames = modeDeviceNames.list;
      break;
    }
    case DIFF: {
      deviceNames = modeDeviceNames.diff;
      break;
    }
    case SYNC: {
      deviceNames = modeDeviceNames.sync;
      break;
    }
    case LIST_DIFF: {
      deviceNames = modeDeviceNames.list.intersection(modeDeviceNames.diff);
      break;
    }
    case DIFF_SYNC: {
      deviceNames = modeDeviceNames.diff.intersection(modeDeviceNames.sync);
      break;
    }
    case LIST_DIFF_SYNC: {
      deviceNames = modeDeviceNames.list.intersection(
        modeDeviceNames.diff.intersection(modeDeviceNames.sync),
      );
      break;
    }
  }

  return deviceNames;
};

export default deviceNamesFromModes;
