import type { DELETE_DLC } from "../../../../../constants/dlcs/dlc-diff-action-types.constants.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";

export interface DeleteDlcDiffAction {
  type: typeof DELETE_DLC;
  data: {
    subpath: string;
    fs: {
      type: RomFsType;
    };
  };
}
