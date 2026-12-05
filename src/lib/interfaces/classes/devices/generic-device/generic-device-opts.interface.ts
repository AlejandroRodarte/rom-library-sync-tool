import type { ConsolesMutateFn } from "../../../../types/consoles/consoles-mutate-fn.type.js";
import type { DeviceEnvDataToGenericDevicePathsFn } from "../../../../types/paths/device-env-data-to-generic-device-paths-fn.type.js";

export interface GenericDeviceOpts {
  mutate: {
    consoles: {
      fn: ConsolesMutateFn;
    };
  };
  build: {
    paths: {
      deviceEnvDataToGenericDevicePathsFn: DeviceEnvDataToGenericDevicePathsFn;
    };
  };
}
