import {
  DIFF,
  DIFF_SYNC,
  LIST,
  LIST_DIFF,
  LIST_DIFF_SYNC,
  SYNC,
} from "../../../constants/modes/mode-names.constants.js";
import type { ContentTargetName } from "../../../types/content-targets/content-target-name.type.js";
import type { ModeName } from "../../../types/modes/mode-name.type.js";

const buildContentTargetNamesFromModes = (
  mode: ModeName,
  modeContentTargetNames: {
    list: ReadonlySet<ContentTargetName>;
    diff: ReadonlySet<ContentTargetName>;
    sync: ReadonlySet<ContentTargetName>;
  },
): ReadonlySet<ContentTargetName> => {
  let contentTargetNames: ReadonlySet<ContentTargetName>;

  switch (mode) {
    case LIST: {
      contentTargetNames = modeContentTargetNames.list;
      break;
    }
    case DIFF: {
      contentTargetNames = modeContentTargetNames.diff;
      break;
    }
    case SYNC: {
      contentTargetNames = modeContentTargetNames.sync;
      break;
    }
    case LIST_DIFF: {
      contentTargetNames = modeContentTargetNames.list.intersection(
        modeContentTargetNames.diff,
      );
      break;
    }
    case DIFF_SYNC: {
      contentTargetNames = modeContentTargetNames.diff.intersection(
        modeContentTargetNames.sync,
      );
      break;
    }
    case LIST_DIFF_SYNC: {
      contentTargetNames = modeContentTargetNames.list.intersection(
        modeContentTargetNames.diff.intersection(modeContentTargetNames.sync),
      );
      break;
    }
  }

  return contentTargetNames;
};

export default buildContentTargetNamesFromModes;
