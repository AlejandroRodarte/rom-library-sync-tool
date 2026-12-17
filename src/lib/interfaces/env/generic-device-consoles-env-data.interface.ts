import type { ConsoleName } from "../../types/consoles/console-name.type.js";
import type { GenericDeviceConsoleEnvData } from "../classes/devices/generic-device/env/generic-device-console-env-data.interface.js";

export interface GenericDeviceConsolesEnvData {
  list: ReadonlySet<ConsoleName>;
  data: ReadonlyMap<ConsoleName, GenericDeviceConsoleEnvData>;
}
