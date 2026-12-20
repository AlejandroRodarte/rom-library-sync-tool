import type { AddUpdateDiffAction } from "../../../../../interfaces/classes/devices/generic-device/updates/add-update-diff-action.interface.js";
import type { DeleteUpdateDiffAction } from "../../../../../interfaces/classes/devices/generic-device/updates/delete-update-diff-action.interface.js";

export type UpdateDiffAction = AddUpdateDiffAction | DeleteUpdateDiffAction;
