import type { EsDeGamelistsPayload } from "../../interfaces/content-targets/es-de-gamelists-payload.interface.js";
import type { MediaPayload } from "../../interfaces/content-targets/media-payload.interface.js";
import type { RomsPayload } from "../../interfaces/content-targets/roms-payload.interface.js";
import type { ContentTargetName } from "./content-target-name.type.js";

export type ContentTargetPayload<
  PayloadLookupType extends { [C in ContentTargetName]: any },
> =
  | RomsPayload<PayloadLookupType>
  | MediaPayload<PayloadLookupType>
  | EsDeGamelistsPayload<PayloadLookupType>;
