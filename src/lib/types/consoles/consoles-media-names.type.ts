import type { MediaName } from "../media/media-name.type.js";
import type { ConsoleName } from "./console-name.type.js";

export type ConsolesMediaNames = Map<ConsoleName, ReadonlySet<MediaName>>;
