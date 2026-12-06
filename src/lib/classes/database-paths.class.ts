import path from "node:path";

import { type DatabasePaths as IDatabasePaths } from "../interfaces/paths/database-paths.interface.js";
import type { ConsoleName } from "../types/consoles/console-name.type.js";
import type { MediaName } from "../types/media/media-name.type.js";
import environment from "../objects/environment.object.js";
import ALL_CONSOLE_NAMES from "../constants/consoles/all-console-names.constant.js";
import type { ConsolePaths } from "../types/consoles/console-paths.types.js";
import ALL_MEDIA_NAMES from "../constants/media/all-media-names.constant.js";
import type { ConsoleContent } from "../types/consoles/console-content.type.js";
import type { MediaPaths } from "../types/media/media-paths.type.js";
import { NINTENDO_WII_U } from "../constants/consoles/console-names.constants.js";
import allExist, {
  type AllExistError,
  type AllExistFalseResult,
} from "../helpers/extras/fs/all-exist.helper.js";
import type { PathAccessItem } from "../interfaces/paths/path-access-item.interface.js";
import { DIR, FILE } from "../constants/fs/fs-types.constants.js";
import { READ } from "../constants/rights/rights.constants.js";
import ALL_CONTENT_TARGET_NAMES from "../constants/content-targets/all-content-target-names.constant.js";

export type ValidateMethodError = AllExistError | AllExistFalseResult["error"];

const fs = {
  allExist,
};

class DatabasePaths {
  private _paths: IDatabasePaths;

  constructor() {
    this._paths = this._initDatabasePaths();
  }

  public getConsoleRomsDatabaseDirPath(consoleName: ConsoleName): string {
    return this._paths.dirs.roms.consoles[consoleName];
  }

  public getConsoleMediaNamesDatabaseDirPath(
    consoleName: ConsoleName,
    mediaName: MediaName,
  ): string {
    return this._paths.dirs.media.consoles[consoleName][mediaName];
  }

  public getConsoleEsDeGamelistDatabaseFilePath(
    consoleName: ConsoleName,
  ): string {
    return this._paths.files["es-de-gamelists"].consoles[consoleName];
  }

  public async validate(): Promise<ValidateMethodError | undefined> {
    const pathAccessItems: PathAccessItem[] = [];

    for (const contentTargetName of ALL_CONTENT_TARGET_NAMES)
      pathAccessItems.push({
        path: this._paths.dirs[contentTargetName].base,
        type: DIR,
        rights: READ,
      });

    for (const path of Object.values(this._paths.dirs.roms.consoles))
      pathAccessItems.push({
        path,
        type: DIR,
        rights: READ,
      });

    for (const mediaPaths of Object.values(this._paths.dirs.media.consoles))
      for (const path of Object.values(mediaPaths))
        pathAccessItems.push({
          path,
          type: DIR,
          rights: READ,
        });

    for (const path of Object.values(
      this._paths.dirs["es-de-gamelists"].consoles,
    ))
      pathAccessItems.push({
        path,
        type: DIR,
        rights: READ,
      });

    for (const path of Object.values(
      this._paths.files["es-de-gamelists"].consoles,
    ))
      pathAccessItems.push({
        path,
        type: FILE,
        rights: READ,
      });

    const [allExistResult, allExistError] = await fs.allExist(pathAccessItems);
    if (allExistError) return allExistError;
    if (!allExistResult.allExist) return allExistResult.error;
  }

  private _initDatabasePaths(): IDatabasePaths {
    const paths: IDatabasePaths = {
      dirs: {
        roms: {
          base: environment.database.paths.roms,
          consoles: Object.fromEntries(
            ALL_CONSOLE_NAMES.map((c) => {
              let consoleRomsDirpath: string;

              switch (c) {
                case NINTENDO_WII_U:
                  consoleRomsDirpath = path.join(
                    environment.database.paths.roms,
                    c,
                    "roms",
                  );
                  break;
                default:
                  consoleRomsDirpath = path.join(
                    environment.database.paths.roms,
                    c,
                  );
                  break;
              }

              return [c, consoleRomsDirpath];
            }),
          ) as ConsolePaths,
        },
        media: {
          base: environment.database.paths.media,
          consoles: Object.fromEntries(
            ALL_CONSOLE_NAMES.map((c) => [
              c,
              Object.fromEntries(
                ALL_MEDIA_NAMES.map((m) => [
                  m,
                  path.join(environment.database.paths.media, c, m),
                ]),
              ),
            ]),
          ) as ConsoleContent<MediaPaths>,
        },
        "es-de-gamelists": {
          base: environment.database.paths["es-de-gamelists"],
          consoles: Object.fromEntries(
            ALL_CONSOLE_NAMES.map((c) => [
              c,
              path.join(environment.database.paths["es-de-gamelists"], c),
            ]),
          ) as ConsolePaths,
        },
      },
      files: {
        "es-de-gamelists": {
          consoles: Object.fromEntries(
            ALL_CONSOLE_NAMES.map((c) => [
              c,
              path.join(
                environment.database.paths["es-de-gamelists"],
                c,
                "gamelist.xml",
              ),
            ]),
          ) as ConsolePaths,
        },
      },
    };

    return paths;
  }
}

export default DatabasePaths;
