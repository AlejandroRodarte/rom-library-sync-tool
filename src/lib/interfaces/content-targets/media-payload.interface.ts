import type { MEDIA } from "../../constants/content-targets/content-target-names.constants.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";

export interface MediaPayload<
  PayloadLookupType extends { [C in ContentTargetName]: any },
> {
  type: typeof MEDIA;
  payload: PayloadLookupType[typeof MEDIA];
}
