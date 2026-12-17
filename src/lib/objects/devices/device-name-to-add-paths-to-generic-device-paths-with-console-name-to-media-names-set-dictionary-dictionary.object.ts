import type GenericDevicePaths from "../../classes/devices/generic-device-paths.class.js";
import addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy from "../../helpers/mutate/devices/generic-device-paths/add-paths-to-generic-device-paths-with-console-name-to-media-names-set-dictionary-using-default-strategy.helper.js";
import type { ConsoleName } from "../../types/consoles/console-name.type.js";
import type { MediaName } from "../../types/media/media-name.type.js";

const deviceNameToAddPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryDictionary: {
  [deviceName: string]: (
    genericDevicePaths: GenericDevicePaths,
    dictionary: ReadonlyMap<ConsoleName, ReadonlySet<MediaName>>,
  ) => void;
} = {
  "alejandro-g751jt":
    addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy,
  "steam-deck-lcd-alejandro":
    addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy,
  default:
    addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy,
};

export default deviceNameToAddPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryDictionary;
