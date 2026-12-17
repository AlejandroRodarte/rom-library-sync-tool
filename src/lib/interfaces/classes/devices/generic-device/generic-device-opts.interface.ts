import type GenericDevicePaths from "../../../../classes/devices/generic-device-paths.class.js";
import type { ConsoleName } from "../../../../types/consoles/console-name.type.js";
import type { ConsolesMutateFn } from "../../../../types/consoles/consoles-mutate-fn.type.js";
import type { MediaName } from "../../../../types/media/media-name.type.js";

export interface GenericDeviceOpts {
  mutate: {
    consoles: {
      fn: ConsolesMutateFn;
    };
    paths: {
      addWithConsoleNameToMediaNamesSetDictionary: (
        genericDevicePaths: GenericDevicePaths,
        dictionary: ReadonlyMap<ConsoleName, ReadonlySet<MediaName>>,
      ) => void;
    };
  };
  build: {
    consoles: {
      tryBuildConsoleNameFromDiffFilename: (
        diffFilename: string,
      ) => ConsoleName | null;
    };
  };
}
