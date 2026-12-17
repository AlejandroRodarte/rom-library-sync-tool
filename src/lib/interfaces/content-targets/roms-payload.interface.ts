import type { ROMS } from "../../constants/content-targets/content-target-names.constants.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";

export interface RomsPayload<
  PayloadLookupType extends { [C in ContentTargetName]: any },
> {
  type: typeof ROMS;
  payload: PayloadLookupType[typeof ROMS];
}
