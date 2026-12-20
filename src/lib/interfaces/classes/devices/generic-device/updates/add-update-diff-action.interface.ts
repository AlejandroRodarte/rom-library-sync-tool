import type { ADD_UPDATE } from "../../../../../constants/updates/update-diff-action-types.constants.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";

export interface AddUpdateDiffAction {
  type: typeof ADD_UPDATE;
  data: {
    subpath: {
      parentFolder: string;
      filename: string;
    };
    fs: {
      type: RomFsType;
    };
  };
}
