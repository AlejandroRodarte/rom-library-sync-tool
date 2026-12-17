import type { ContentTargetName } from "../../../../../types/content-targets/content-target-name.type.js";
import type { ContentTargetPaths } from "../../../../../types/content-targets/content-target-paths.type.js";

export interface GenericDeviceContentTargetsEnvData {
  names: ReadonlySet<ContentTargetName>;
  paths: ContentTargetPaths;
}
