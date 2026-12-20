import type { DELETE_UPDATE } from "../../../../../constants/updates/update-diff-action-types.constants.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";

export interface DeleteUpdateDiffAction {
  type: typeof DELETE_UPDATE;
  data: {
    subpath: string;
    fs: {
      type: RomFsType;
    };
  };
}
