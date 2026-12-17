import { MEDIA } from "../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFF,
  DIFF_SYNC,
  LIST,
  LIST_DIFF,
  LIST_DIFF_SYNC,
  SYNC,
} from "../../../constants/modes/mode-names.constants.js";
import type { GenericDeviceConsoleEnvData } from "../../../interfaces/classes/devices/generic-device/env/generic-device-console-env-data.interface.js";
import type { ConsoleName } from "../../../types/consoles/console-name.type.js";
import type { ModeName } from "../../../types/modes/mode-name.type.js";
import buildConsoleNamesFromModes from "./build-console-names-from-modes.helper.js";

const buildDeviceConsolesEnvDataFromModes = (
  mode: ModeName,
  modeDeviceConsolesEnvData: {
    list: ReadonlyMap<ConsoleName, GenericDeviceConsoleEnvData>;
    diff: ReadonlyMap<ConsoleName, GenericDeviceConsoleEnvData>;
    sync: ReadonlyMap<ConsoleName, GenericDeviceConsoleEnvData>;
  },
): ReadonlyMap<ConsoleName, GenericDeviceConsoleEnvData> => {
  const listConsoleNames: ReadonlySet<ConsoleName> = new Set(
    modeDeviceConsolesEnvData.list.keys(),
  );
  const diffConsoleNames: ReadonlySet<ConsoleName> = new Set(
    modeDeviceConsolesEnvData.diff.keys(),
  );
  const syncConsoleNames: ReadonlySet<ConsoleName> = new Set(
    modeDeviceConsolesEnvData.sync.keys(),
  );

  const consoleNames = buildConsoleNamesFromModes(mode, {
    list: listConsoleNames,
    diff: diffConsoleNames,
    sync: syncConsoleNames,
  });

  const deviceConsolesEnvData: Map<ConsoleName, GenericDeviceConsoleEnvData> =
    new Map();

  for (const consoleName of consoleNames)
    switch (mode) {
      case LIST: {
        const listConsoleEnvData =
          modeDeviceConsolesEnvData.list.get(consoleName);
        if (!listConsoleEnvData) continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: listConsoleEnvData["content-targets"][MEDIA].names,
            },
          },
        });
        break;
      }
      case DIFF: {
        const diffConsoleEnvData =
          modeDeviceConsolesEnvData.diff.get(consoleName);
        if (!diffConsoleEnvData) continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: diffConsoleEnvData["content-targets"][MEDIA].names,
            },
          },
        });
        break;
      }
      case SYNC: {
        const syncConsoleEnvData =
          modeDeviceConsolesEnvData.sync.get(consoleName);
        if (!syncConsoleEnvData) continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: syncConsoleEnvData["content-targets"][MEDIA].names,
            },
          },
        });
        break;
      }
      case LIST_DIFF: {
        const listConsoleEnvData =
          modeDeviceConsolesEnvData.list.get(consoleName);
        const diffConsoleEnvData =
          modeDeviceConsolesEnvData.diff.get(consoleName);

        if (!listConsoleEnvData || !diffConsoleEnvData) continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: listConsoleEnvData["content-targets"][
                MEDIA
              ].names.intersection(
                diffConsoleEnvData["content-targets"][MEDIA].names,
              ),
            },
          },
        });
        break;
      }
      case DIFF_SYNC: {
        const diffConsoleEnvData =
          modeDeviceConsolesEnvData.diff.get(consoleName);
        const syncConsoleEnvData =
          modeDeviceConsolesEnvData.sync.get(consoleName);

        if (!diffConsoleEnvData || !syncConsoleEnvData) continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: diffConsoleEnvData["content-targets"][
                MEDIA
              ].names.intersection(
                syncConsoleEnvData["content-targets"][MEDIA].names,
              ),
            },
          },
        });
        break;
      }
      case LIST_DIFF_SYNC: {
        const listConsoleEnvData =
          modeDeviceConsolesEnvData.list.get(consoleName);
        const diffConsoleEnvData =
          modeDeviceConsolesEnvData.diff.get(consoleName);
        const syncConsoleEnvData =
          modeDeviceConsolesEnvData.sync.get(consoleName);

        if (!listConsoleEnvData || !diffConsoleEnvData || !syncConsoleEnvData)
          continue;

        deviceConsolesEnvData.set(consoleName, {
          name: consoleName,
          "content-targets": {
            [MEDIA]: {
              names: listConsoleEnvData["content-targets"][
                MEDIA
              ].names.intersection(
                diffConsoleEnvData["content-targets"][MEDIA].names.intersection(
                  syncConsoleEnvData["content-targets"][MEDIA].names,
                ),
              ),
            },
          },
        });
        break;
      }
    }

  return deviceConsolesEnvData;
};

export default buildDeviceConsolesEnvDataFromModes;
