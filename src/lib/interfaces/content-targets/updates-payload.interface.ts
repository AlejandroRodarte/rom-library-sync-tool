import type { UPDATES } from "../../constants/content-targets/content-target-names.constants.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";

export interface UpdatesPayload<
  PayloadLookupType extends { [C in ContentTargetName]: any },
> {
  type: typeof UPDATES;
  payload: PayloadLookupType[typeof UPDATES];
}
