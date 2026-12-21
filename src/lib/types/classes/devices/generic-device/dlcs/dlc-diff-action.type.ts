import type { AddDlcDiffAction } from "../../../../../interfaces/classes/devices/generic-device/dlcs/add-dlc-diff-action.interface.js";
import type { DeleteDlcDiffAction } from "../../../../../interfaces/classes/devices/generic-device/dlcs/delete-dlc-diff-action.interface.js";

export type DlcDiffAction = AddDlcDiffAction | DeleteDlcDiffAction;
