import type { DlcsConsoleName } from "../../../../../types/content-targets/dlcs-console-name.type.js";

export interface WriteDlcsListOperation {
  paths: {
    device: {
      dir: string;
    };
    project: {
      file: string;
    };
  };
  names: {
    console: DlcsConsoleName;
  };
}
