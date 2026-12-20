import type { UpdatesConsoleName } from "../../../../../types/content-targets/updates-console-name.type.js";

export interface WriteUpdatesListOperation {
  paths: {
    device: {
      dir: string;
    };
    project: {
      file: string;
    };
  };
  names: {
    console: UpdatesConsoleName;
  };
}
