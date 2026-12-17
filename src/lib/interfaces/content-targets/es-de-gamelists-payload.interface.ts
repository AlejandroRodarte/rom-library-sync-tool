import type { ES_DE_GAMELISTS } from "../../constants/content-targets/content-target-names.constants.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";

export interface EsDeGamelistsPayload<
  PayloadLookupType extends { [C in ContentTargetName]: any },
> {
  type: typeof ES_DE_GAMELISTS;
  payload: PayloadLookupType[typeof ES_DE_GAMELISTS];
}
