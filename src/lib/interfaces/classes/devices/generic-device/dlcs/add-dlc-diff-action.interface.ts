import type { ADD_DLC } from "../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";

export interface AddDlcDiffAction {
  type: typeof ADD_DLC;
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
