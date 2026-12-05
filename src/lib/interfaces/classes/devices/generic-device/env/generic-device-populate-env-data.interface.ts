import type { TitleNameBuildStrategy } from "../../../../../types/titles/title-name-build-strategy.type.js";

export interface GenericDevicePopulateEnvData {
  titles: {
    name: {
      build: {
        strategy: {
          name: TitleNameBuildStrategy;
        };
      };
    };
  };
}
