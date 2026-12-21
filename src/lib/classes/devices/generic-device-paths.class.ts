import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
  LISTS,
  LOGS,
} from "../../constants/devices/device-top-level-data-directory-names.constants.js";
import createEmptyFile, {
  type CreateEmptyFileError,
} from "../../helpers/extras/fs/create-empty-file.helper.js";
import type { DeleteFileError } from "../../helpers/extras/fs/delete-file.helper.js";
import deleteFile from "../../helpers/extras/fs/delete-file.helper.js";
import type { ExistsFalseErrors } from "../../helpers/extras/fs/exists.helper.js";
import type { FileExistsError } from "../../helpers/extras/fs/file-exists.helper.js";
import fileExists from "../../helpers/extras/fs/file-exists.helper.js";
import ls from "../../helpers/extras/fs/ls.helper.js";
import type { ReaddirError } from "../../helpers/wrappers/modules/fs/readdir.helper.js";
import type { DiffPaths } from "../../interfaces/classes/devices/generic-device/paths/diff-paths.interface.js";
import { type GenericDevicePaths as IGenericDevicePaths } from "../../interfaces/classes/devices/generic-device/paths/generic-device-paths.interface.js";
import type { ListPaths } from "../../interfaces/classes/devices/generic-device/paths/list-paths.interface.js";
import type { SyncPaths } from "../../interfaces/classes/devices/generic-device/paths/sync-paths.interface.js";
import type { ConsoleName } from "../../types/consoles/console-name.type.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";
import type { ContentTargetPayload } from "../../types/content-targets/content-target-payload.type.js";
import type { DlcsConsoleName } from "../../types/content-targets/dlcs-console-name.type.js";
import type { UpdatesConsoleName } from "../../types/content-targets/updates-console-name.type.js";
import type { DeviceTopLevelDataDirectoryName } from "../../types/devices/device-top-level-data-directory-name.type.js";
import type { MediaName } from "../../types/media/media-name.type.js";
import Update from "../entities/update.class.js";
import FileIONotFoundError from "../errors/file-io-not-found-error.class.js";

export type SyncedFileExistsMethodError = FileExistsError | ExistsFalseErrors;
export type ClearProjectDiffDirsError = ReaddirError | DeleteFileError;
export type DeleteSyncedFileMethodError = DeleteFileError;
export type CreateSyncedFileMethodError = CreateEmptyFileError;
export type ComputeConsoleNameToMediaNamesDictionaryFromDiffFileEntriesError =
  ReaddirError;

class GenericDevicePaths {
  private _paths: IGenericDevicePaths;

  constructor(paths: {
    dirs: {
      project: {
        base: string;
        [LOGS]: {
          base: string;
        };
        [LISTS]: {
          base: string;
          "content-targets": {
            [T in ContentTargetName]: {
              base: string;
            };
          };
        };
        [DIFFS]: {
          base: string;
          "content-targets": {
            [T in ContentTargetName]: {
              base: string;
            };
          };
        };
        [FAILED]: {
          base: string;
          "content-targets": {
            [T in ContentTargetName]: {
              base: string;
            };
          };
        };
      };
      "content-targets": {
        [T in ContentTargetName]: {
          base: string;
        };
      };
    };
    files: {
      project: {
        synced: string;
        [LOGS]: {
          duplicates: string;
          scrapped: string;
        };
      };
    };
  }) {
    this._paths = {
      dirs: {
        project: {
          base: paths.dirs.project.base,
          [LOGS]: {
            base: paths.dirs.project[LOGS].base,
          },
          [LISTS]: {
            base: paths.dirs.project[LISTS].base,
            "content-targets": {
              [ROMS]: paths.dirs.project[LISTS]["content-targets"][ROMS].base,
              [MEDIA]: {
                base: paths.dirs.project[LISTS]["content-targets"][MEDIA].base,
                names: new Map(),
              },
              [ES_DE_GAMELISTS]:
                paths.dirs.project[LISTS]["content-targets"][ES_DE_GAMELISTS]
                  .base,
              [UPDATES]:
                paths.dirs.project[LISTS]["content-targets"][UPDATES].base,
              [DLCS]: paths.dirs.project[LISTS]["content-targets"][DLCS].base,
            },
          },
          [DIFFS]: {
            base: paths.dirs.project[DIFFS].base,
            "content-targets": {
              [ROMS]: paths.dirs.project[DIFFS]["content-targets"][ROMS].base,
              [MEDIA]: {
                base: paths.dirs.project[DIFFS]["content-targets"][MEDIA].base,
                names: new Map(),
              },
              [ES_DE_GAMELISTS]:
                paths.dirs.project[DIFFS]["content-targets"][ES_DE_GAMELISTS]
                  .base,
              [UPDATES]:
                paths.dirs.project[DIFFS]["content-targets"][UPDATES].base,
              [DLCS]: paths.dirs.project[DIFFS]["content-targets"][DLCS].base,
            },
          },
          [FAILED]: {
            base: paths.dirs.project[FAILED].base,
            "content-targets": {
              [ROMS]: paths.dirs.project[FAILED]["content-targets"][ROMS].base,
              [MEDIA]: {
                base: paths.dirs.project[FAILED]["content-targets"][MEDIA].base,
                names: new Map(),
              },
              [ES_DE_GAMELISTS]:
                paths.dirs.project[FAILED]["content-targets"][ES_DE_GAMELISTS]
                  .base,
              [UPDATES]:
                paths.dirs.project[FAILED]["content-targets"][UPDATES].base,
              [DLCS]: paths.dirs.project[FAILED]["content-targets"][DLCS].base,
            },
          },
        },
        "content-targets": {
          [ROMS]: {
            base: paths.dirs["content-targets"][ROMS].base,
            consoles: new Map(),
          },
          [MEDIA]: {
            base: paths.dirs["content-targets"][MEDIA].base,
            consoles: new Map(),
          },
          [ES_DE_GAMELISTS]: {
            base: paths.dirs["content-targets"][ES_DE_GAMELISTS].base,
            consoles: new Map(),
          },
          [UPDATES]: {
            base: paths.dirs["content-targets"][UPDATES].base,
            consoles: new Map(),
          },
          [DLCS]: {
            base: paths.dirs["content-targets"][DLCS].base,
            consoles: new Map(),
          },
        },
      },
      files: {
        project: {
          synced: paths.files.project.synced,
          [LOGS]: {
            duplicates: paths.files.project[LOGS].duplicates,
            scrapped: paths.files.project[LOGS].scrapped,
          },
          [LISTS]: {
            [ROMS]: {
              consoles: new Map(),
            },
            [MEDIA]: {
              consoles: new Map(),
            },
            [ES_DE_GAMELISTS]: {
              consoles: new Map(),
            },
            [UPDATES]: {
              consoles: new Map(),
            },
            [DLCS]: {
              consoles: new Map(),
            },
          },
          [DIFFS]: {
            [ROMS]: {
              consoles: new Map(),
            },
            [MEDIA]: {
              consoles: new Map(),
            },
            [ES_DE_GAMELISTS]: {
              consoles: new Map(),
            },
            [UPDATES]: {
              consoles: new Map(),
            },
            [DLCS]: {
              consoles: new Map(),
            },
          },
          [FAILED]: {
            [ROMS]: {
              consoles: new Map(),
            },
            [MEDIA]: {
              consoles: new Map(),
            },
            [ES_DE_GAMELISTS]: {
              consoles: new Map(),
            },
            [UPDATES]: {
              consoles: new Map(),
            },
            [DLCS]: {
              consoles: new Map(),
            },
          },
        },
        "content-targets": {
          [ES_DE_GAMELISTS]: {
            consoles: new Map(),
          },
        },
      },
    };
  }

  public get projectLogsDuplicatesFilepath(): string {
    return this._paths.files.project[LOGS].duplicates;
  }

  public get projectLogsScrappedFilepath(): string {
    return this._paths.files.project[LOGS].scrapped;
  }

  public getContentTargetListPaths(
    contentTargetName: ContentTargetName,
  ): ListPaths {
    switch (contentTargetName) {
      case ROMS:
        return {
          project: {
            dirs: [
              this._paths.dirs.project.base,
              this._paths.dirs.project[LISTS].base,
              this._paths.dirs.project[LISTS]["content-targets"][ROMS],
            ],
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][ROMS].base,
              ...this._paths.dirs["content-targets"][ROMS].consoles
                .values()
                .toArray(),
            ],
          },
        };
      case MEDIA: {
        const deviceDirPaths: string[] = [
          this._paths.dirs["content-targets"][MEDIA].base,
        ];

        for (const [, consoleMediaPaths] of this._paths.dirs["content-targets"][
          MEDIA
        ].consoles)
          deviceDirPaths.push(
            consoleMediaPaths.base,
            ...consoleMediaPaths.names.values().toArray(),
          );

        return {
          project: {
            dirs: [
              this._paths.dirs.project.base,
              this._paths.dirs.project[LISTS].base,
              ...this._paths.dirs.project[LISTS]["content-targets"][MEDIA].names
                .values()
                .toArray(),
            ],
          },
          device: {
            dirs: deviceDirPaths,
          },
        };
      }
      case ES_DE_GAMELISTS: {
        return {
          project: {
            dirs: [
              this._paths.dirs.project.base,
              this._paths.dirs.project[LISTS].base,
              this._paths.dirs.project[LISTS]["content-targets"][
                ES_DE_GAMELISTS
              ],
            ],
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][ES_DE_GAMELISTS].base,
              ...this._paths.dirs["content-targets"][ES_DE_GAMELISTS].consoles
                .values()
                .toArray(),
            ],
            files: this._paths.files["content-targets"][
              ES_DE_GAMELISTS
            ].consoles
              .values()
              .toArray(),
          },
        };
      }
      case UPDATES: {
        return {
          project: {
            dirs: [
              this._paths.dirs.project.base,
              this._paths.dirs.project[LISTS].base,
              this._paths.dirs.project[LISTS]["content-targets"][UPDATES],
            ],
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][UPDATES].base,
              ...this._paths.dirs["content-targets"][UPDATES].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
      case DLCS: {
        return {
          project: {
            dirs: [
              this._paths.dirs.project.base,
              this._paths.dirs.project[LISTS].base,
              this._paths.dirs.project[LISTS]["content-targets"][DLCS],
            ],
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][DLCS].base,
              ...this._paths.dirs["content-targets"][DLCS].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
    }
  }

  public getContentTargetDiffPaths(
    contentTargetNames: ContentTargetName,
  ): DiffPaths {
    switch (contentTargetNames) {
      case ROMS: {
        return {
          project: {
            [LISTS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[LISTS].base,
                this._paths.dirs.project[LISTS]["content-targets"][ROMS],
              ],
              files: this._paths.files.project[LISTS][ROMS].consoles
                .values()
                .toArray(),
            },
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][ROMS],
              ],
            },
          },
        };
      }
      case MEDIA: {
        const listFilePaths: string[] = [];
        for (const [, consoleMediaPaths] of this._paths.files.project[LISTS][
          MEDIA
        ].consoles)
          listFilePaths.push(...consoleMediaPaths.values().toArray());

        return {
          project: {
            [LISTS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[LISTS].base,
                this._paths.dirs.project[LISTS]["content-targets"][MEDIA].base,
                ...this._paths.dirs.project[LISTS]["content-targets"][
                  MEDIA
                ].names
                  .values()
                  .toArray(),
              ],
              files: listFilePaths,
            },
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][MEDIA].base,
                ...this._paths.dirs.project[DIFFS]["content-targets"][
                  MEDIA
                ].names
                  .values()
                  .toArray(),
              ],
            },
          },
        };
      }
      case ES_DE_GAMELISTS: {
        return {
          project: {
            [LISTS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[LISTS].base,
                this._paths.dirs.project[LISTS]["content-targets"][
                  ES_DE_GAMELISTS
                ],
              ],
              files: this._paths.files.project[LISTS][ES_DE_GAMELISTS].consoles
                .values()
                .toArray(),
            },
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][
                  ES_DE_GAMELISTS
                ],
              ],
            },
          },
        };
      }
      case UPDATES: {
        return {
          project: {
            [LISTS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[LISTS].base,
                this._paths.dirs.project[LISTS]["content-targets"][UPDATES],
              ],
              files: this._paths.files.project[LISTS][UPDATES].consoles
                .values()
                .toArray(),
            },
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][UPDATES],
              ],
            },
          },
        };
      }
      case DLCS: {
        return {
          project: {
            [LISTS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[LISTS].base,
                this._paths.dirs.project[LISTS]["content-targets"][DLCS],
              ],
              files: this._paths.files.project[LISTS][DLCS].consoles
                .values()
                .toArray(),
            },
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][DLCS],
              ],
            },
          },
        };
      }
    }
  }

  public getContentTargetSyncPaths(
    contentTargetName: ContentTargetName,
  ): SyncPaths {
    switch (contentTargetName) {
      case ROMS: {
        return {
          project: {
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][ROMS],
              ],
              files: this._paths.files.project[DIFFS][ROMS].consoles
                .values()
                .toArray(),
            },
            [FAILED]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[FAILED].base,
                this._paths.dirs.project[FAILED]["content-targets"][ROMS],
              ],
              files: this._paths.files.project[FAILED][ROMS].consoles
                .values()
                .toArray(),
            },
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][ROMS].base,
              ...this._paths.dirs["content-targets"][ROMS].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
      case MEDIA: {
        const diffFiles: string[] = [];

        for (const [, consoleMediaDiffFiles] of this._paths.files.project[
          DIFFS
        ][MEDIA].consoles)
          diffFiles.push(...consoleMediaDiffFiles.values().toArray());

        const failedFiles: string[] = [];

        for (const [, consoleMediaFailedFiles] of this._paths.files.project[
          FAILED
        ][MEDIA].consoles)
          failedFiles.push(...consoleMediaFailedFiles.values().toArray());

        const deviceDirs: string[] = [
          this._paths.dirs["content-targets"][MEDIA].base,
        ];

        for (const [, deviceConsoleMediaDirs] of this._paths.dirs[
          "content-targets"
        ][MEDIA].consoles)
          deviceDirs.push(
            deviceConsoleMediaDirs.base,
            ...deviceConsoleMediaDirs.names.values().toArray(),
          );

        return {
          project: {
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][MEDIA].base,
                ...this._paths.dirs.project[DIFFS]["content-targets"][
                  MEDIA
                ].names
                  .values()
                  .toArray(),
              ],
              files: diffFiles,
            },
            [FAILED]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[FAILED].base,
                this._paths.dirs.project[FAILED]["content-targets"][MEDIA].base,
                ...this._paths.dirs.project[FAILED]["content-targets"][
                  MEDIA
                ].names
                  .values()
                  .toArray(),
              ],
              files: failedFiles,
            },
          },
          device: {
            dirs: deviceDirs,
          },
        };
      }
      case ES_DE_GAMELISTS: {
        return {
          project: {
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][
                  ES_DE_GAMELISTS
                ],
              ],
              files: this._paths.files.project[DIFFS][ES_DE_GAMELISTS].consoles
                .values()
                .toArray(),
            },
            [FAILED]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[FAILED].base,
                this._paths.dirs.project[FAILED]["content-targets"][
                  ES_DE_GAMELISTS
                ],
              ],
              files: this._paths.files.project[FAILED][ES_DE_GAMELISTS].consoles
                .values()
                .toArray(),
            },
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][ES_DE_GAMELISTS].base,
              ...this._paths.dirs["content-targets"][ES_DE_GAMELISTS].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
      case UPDATES: {
        return {
          project: {
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][UPDATES],
              ],
              files: this._paths.files.project[DIFFS][UPDATES].consoles
                .values()
                .toArray(),
            },
            [FAILED]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[FAILED].base,
                this._paths.dirs.project[FAILED]["content-targets"][UPDATES],
              ],
              files: this._paths.files.project[FAILED][UPDATES].consoles
                .values()
                .toArray(),
            },
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][UPDATES].base,
              ...this._paths.dirs["content-targets"][UPDATES].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
      case DLCS: {
        return {
          project: {
            [DIFFS]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[DIFFS].base,
                this._paths.dirs.project[DIFFS]["content-targets"][DLCS],
              ],
              files: this._paths.files.project[DIFFS][DLCS].consoles
                .values()
                .toArray(),
            },
            [FAILED]: {
              dirs: [
                this._paths.dirs.project.base,
                this._paths.dirs.project[FAILED].base,
                this._paths.dirs.project[FAILED]["content-targets"][DLCS],
              ],
              files: this._paths.files.project[FAILED][DLCS].consoles
                .values()
                .toArray(),
            },
          },
          device: {
            dirs: [
              this._paths.dirs["content-targets"][DLCS].base,
              ...this._paths.dirs["content-targets"][DLCS].consoles
                .values()
                .toArray(),
            ],
          },
        };
      }
    }
  }

  public getProjectContentTargetDirpath(
    deviceTopLevelDataDirectoryName: Exclude<
      DeviceTopLevelDataDirectoryName,
      typeof LOGS
    >,
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {};
      [MEDIA]: {
        mediaName: MediaName | "base";
      };
      [ES_DE_GAMELISTS]: {};
      [UPDATES]: {};
      [DLCS]: {};
    }>,
  ): string | undefined {
    switch (contentTargetPayload.type) {
      case MEDIA:
        switch (contentTargetPayload.payload.mediaName) {
          case "base":
            return this._paths.dirs.project[deviceTopLevelDataDirectoryName][
              "content-targets"
            ][MEDIA].base;
          default:
            return this._paths.dirs.project[deviceTopLevelDataDirectoryName][
              "content-targets"
            ][MEDIA].names.get(contentTargetPayload.payload.mediaName);
        }
      default:
        return this._paths.dirs.project[deviceTopLevelDataDirectoryName][
          "content-targets"
        ][contentTargetPayload.type];
    }
  }

  public getProjectContentTargetFilepath(
    deviceTopLevelDataDirectoryName: Exclude<
      DeviceTopLevelDataDirectoryName,
      typeof LOGS
    >,
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {
        consoleName: ConsoleName;
      };
      [MEDIA]: {
        consoleName: ConsoleName;
        mediaName: MediaName;
      };
      [ES_DE_GAMELISTS]: {
        consoleName: ConsoleName;
      };
      [UPDATES]: {
        consoleName: UpdatesConsoleName;
      };
      [DLCS]: {
        consoleName: DlcsConsoleName;
      };
    }>,
  ): string | undefined {
    switch (contentTargetPayload.type) {
      case MEDIA:
        return this._paths.files.project[deviceTopLevelDataDirectoryName][
          MEDIA
        ].consoles
          .get(contentTargetPayload.payload.consoleName)
          ?.get(contentTargetPayload.payload.mediaName);
      case UPDATES:
      case DLCS:
        return this._paths.files.project[deviceTopLevelDataDirectoryName][
          contentTargetPayload.type
        ].consoles.get(contentTargetPayload.payload.consoleName);
      default:
        return this._paths.files.project[deviceTopLevelDataDirectoryName][
          contentTargetPayload.type
        ].consoles.get(contentTargetPayload.payload.consoleName);
    }
  }

  public getContentTargetDirpath(
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {
        consoleName: ConsoleName | "base";
      };
      [MEDIA]:
        | { consoleName: "base"; mediaName: null }
        | { consoleName: ConsoleName; mediaName: MediaName | "base" };
      [ES_DE_GAMELISTS]: {
        consoleName: ConsoleName | "base";
      };
      [UPDATES]: {
        consoleName: UpdatesConsoleName | "base";
      };
      [DLCS]: {
        consoleName: DlcsConsoleName | "base";
      };
    }>,
  ): string | undefined {
    switch (contentTargetPayload.type) {
      case MEDIA:
        switch (contentTargetPayload.payload.consoleName) {
          case "base":
            return this._paths.dirs["content-targets"][MEDIA].base;
          default:
            switch (contentTargetPayload.payload.mediaName) {
              case "base":
                return this._paths.dirs["content-targets"][MEDIA].consoles.get(
                  contentTargetPayload.payload.consoleName,
                )?.base;
              default:
                return this._paths.dirs["content-targets"][MEDIA].consoles
                  .get(contentTargetPayload.payload.consoleName)
                  ?.names.get(contentTargetPayload.payload.mediaName);
            }
        }
      case UPDATES:
      case DLCS:
        switch (contentTargetPayload.payload.consoleName) {
          case "base":
            return this._paths.dirs["content-targets"][
              contentTargetPayload.type
            ].base;
          default:
            return this._paths.dirs["content-targets"][
              contentTargetPayload.type
            ].consoles.get(contentTargetPayload.payload.consoleName);
        }
      default: {
        switch (contentTargetPayload.payload.consoleName) {
          case "base":
            return this._paths.dirs["content-targets"][
              contentTargetPayload.type
            ].base;
          default:
            return this._paths.dirs["content-targets"][
              contentTargetPayload.type
            ].consoles.get(contentTargetPayload.payload.consoleName);
        }
      }
    }
  }

  public getContentTargetFilepath(
    contentTargetPayload: Extract<
      ContentTargetPayload<{
        [ROMS]: {};
        [MEDIA]: {};
        [ES_DE_GAMELISTS]: {
          consoleName: ConsoleName;
        };
        [UPDATES]: {};
        [DLCS]: {};
      }>,
      { type: typeof ES_DE_GAMELISTS }
    >,
  ): string | undefined {
    return this._paths.files["content-targets"][
      contentTargetPayload.type
    ].consoles.get(contentTargetPayload.payload.consoleName);
  }

  public addProjectContentTargetDirpath(
    deviceTopLevelDataDirectoryName: Exclude<
      DeviceTopLevelDataDirectoryName,
      typeof LOGS
    >,
    contentTargetPayload: Extract<
      ContentTargetPayload<{
        [ROMS]: {};
        [MEDIA]: {
          mediaName: MediaName;
        };
        [ES_DE_GAMELISTS]: {};
        [UPDATES]: {};
        [DLCS]: {};
      }>,
      { type: typeof MEDIA }
    >,
    path: string,
  ): void {
    this._paths.dirs.project[deviceTopLevelDataDirectoryName][
      "content-targets"
    ][contentTargetPayload.type].names.set(
      contentTargetPayload.payload.mediaName,
      path,
    );
  }

  public addProjectContentTargetFilepath(
    deviceTopLevelDataDirectoryName: Exclude<
      DeviceTopLevelDataDirectoryName,
      typeof LOGS
    >,
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {
        consoleName: ConsoleName;
      };
      [MEDIA]: {
        consoleName: ConsoleName;
        mediaName: MediaName;
      };
      [ES_DE_GAMELISTS]: {
        consoleName: ConsoleName;
      };
      [UPDATES]: {
        consoleName: UpdatesConsoleName;
      };
      [DLCS]: {
        consoleName: DlcsConsoleName;
      };
    }>,
    path: string,
  ): void {
    switch (contentTargetPayload.type) {
      case MEDIA: {
        const mediaPaths = this._paths.files.project[
          deviceTopLevelDataDirectoryName
        ][contentTargetPayload.type].consoles.get(
          contentTargetPayload.payload.consoleName,
        );
        if (!mediaPaths)
          this._paths.files.project[deviceTopLevelDataDirectoryName][
            contentTargetPayload.type
          ].consoles.set(
            contentTargetPayload.payload.consoleName,
            new Map([[contentTargetPayload.payload.mediaName, path]]),
          );
        else mediaPaths.set(contentTargetPayload.payload.mediaName, path);
        break;
      }
      case UPDATES:
      case DLCS: {
        this._paths.files.project[deviceTopLevelDataDirectoryName][
          contentTargetPayload.type
        ].consoles.set(contentTargetPayload.payload.consoleName, path);
        break;
      }
      default: {
        this._paths.files.project[deviceTopLevelDataDirectoryName][
          contentTargetPayload.type
        ].consoles.set(contentTargetPayload.payload.consoleName, path);
        break;
      }
    }
  }

  public addContentTargetDirpath(
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {
        consoleName: ConsoleName;
      };
      [MEDIA]: {
        consoleName: ConsoleName;
        mediaName: MediaName | "base";
      };
      [ES_DE_GAMELISTS]: {
        consoleName: ConsoleName;
      };
      [UPDATES]: {
        consoleName: UpdatesConsoleName;
      };
      [DLCS]: {
        consoleName: DlcsConsoleName;
      };
    }>,
    path: string,
  ): void {
    switch (contentTargetPayload.type) {
      case MEDIA: {
        const mediaPaths = this._paths.dirs["content-targets"][
          contentTargetPayload.type
        ].consoles.get(contentTargetPayload.payload.consoleName);

        if (!mediaPaths && contentTargetPayload.payload.mediaName === "base") {
          this._paths.dirs["content-targets"][
            contentTargetPayload.type
          ].consoles.set(contentTargetPayload.payload.consoleName, {
            base: path,
            names: new Map(),
          });
          break;
        }

        if (!mediaPaths || contentTargetPayload.payload.mediaName === "base")
          break;

        mediaPaths.names.set(contentTargetPayload.payload.mediaName, path);
        break;
      }
      case UPDATES:
      case DLCS: {
        this._paths.dirs["content-targets"][
          contentTargetPayload.type
        ].consoles.set(contentTargetPayload.payload.consoleName, path);
        break;
      }
      default: {
        this._paths.dirs["content-targets"][
          contentTargetPayload.type
        ].consoles.set(contentTargetPayload.payload.consoleName, path);
        break;
      }
    }
  }

  public addContentTargetFilepath(
    contentTargetPayload: Extract<
      ContentTargetPayload<{
        [ROMS]: {};
        [MEDIA]: {};
        [ES_DE_GAMELISTS]: {
          consoleName: ConsoleName;
        };
        [UPDATES]: {};
        [DLCS]: {};
      }>,
      { type: typeof ES_DE_GAMELISTS }
    >,
    path: string,
  ): void {
    this._paths.files["content-targets"][
      contentTargetPayload.type
    ].consoles.set(contentTargetPayload.payload.consoleName, path);
  }

  public syncedFileExists: () => Promise<
    [boolean, undefined] | [undefined, SyncedFileExistsMethodError]
  > = async () => {
    const [fileExistsResult, fileExistsError] = await fileExists(
      this._paths.files.project.synced,
    );

    if (fileExistsError) return [undefined, fileExistsError];
    if (
      fileExistsResult.error &&
      !(fileExistsResult.error instanceof FileIONotFoundError)
    )
      return [undefined, fileExistsResult.error];

    return [fileExistsResult.exists, undefined];
  };

  public deleteSyncedFile: () => Promise<
    DeleteSyncedFileMethodError | undefined
  > = async () => {
    const deleteFileError = await deleteFile(this._paths.files.project.synced);
    return deleteFileError;
  };

  public createSyncedFile: () => Promise<
    CreateSyncedFileMethodError | undefined
  > = async () => {
    const createFileError = await createEmptyFile(
      this._paths.files.project.synced,
    );
    return createFileError;
  };

  public clearProjectDiffDirs: () => Promise<
    ClearProjectDiffDirsError | undefined
  > = async () => {
    const [romEntries, romEntriesReaddirError] = await ls(
      this._paths.dirs.project[DIFFS]["content-targets"][ROMS],
    );
    if (romEntriesReaddirError) return romEntriesReaddirError;

    for (const romEntry of romEntries) {
      if (!romEntry.is.file) continue;
      const deleteFileError = await deleteFile(romEntry.path);
      if (deleteFileError) return deleteFileError;
    }

    const [mediaEntries, mediaEntriesReaddirError] = await ls(
      this._paths.dirs.project[DIFFS]["content-targets"][MEDIA].base,
    );
    if (mediaEntriesReaddirError) return mediaEntriesReaddirError;

    for (const mediaEntry of mediaEntries) {
      if (!mediaEntry.is.dir) continue;

      const [mediaNameEntries, mediaNameEntriesError] = await ls(
        mediaEntry.path,
      );
      if (mediaNameEntriesError) return mediaNameEntriesError;

      for (const mediaNameEntry of mediaNameEntries) {
        if (!mediaNameEntry.is.file) continue;
        const deleteFileError = await deleteFile(mediaNameEntry.path);
        if (deleteFileError) return deleteFileError;
      }
    }

    const [gamelistEntries, gamelistEntriesReaddirError] = await ls(
      this._paths.dirs.project[DIFFS]["content-targets"][ES_DE_GAMELISTS],
    );
    if (gamelistEntriesReaddirError) return gamelistEntriesReaddirError;

    for (const gamelistEntry of gamelistEntries) {
      if (!gamelistEntry.is.file) continue;
      const deleteFileError = await deleteFile(gamelistEntry.path);
      if (deleteFileError) return deleteFileError;
    }

    const [updateEntries, updateEntriesReaddirError] = await ls(
      this._paths.dirs.project[DIFFS]["content-targets"][UPDATES],
    );
    if (updateEntriesReaddirError) return updateEntriesReaddirError;

    for (const updateEntry of updateEntries) {
      if (!updateEntry.is.file) continue;
      const deleteFileError = await deleteFile(updateEntry.path);
      if (deleteFileError) return deleteFileError;
    }

    const [dlcEntries, dlcEntriesReaddirError] = await ls(
      this._paths.dirs.project[DIFFS]["content-targets"][DLCS],
    );
    if (dlcEntriesReaddirError) return dlcEntriesReaddirError;

    for (const dlcEntry of dlcEntries) {
      if (!dlcEntry.is.file) continue;
      const deleteFileError = await deleteFile(dlcEntry.path);
      if (deleteFileError) return deleteFileError;
    }
  };

  public async computeConsoleNameToMediaNamesDictionaryFromDiffFileEntries(
    tryBuildConsoleNameFromDiffFilename: (
      diffFilename: string,
    ) => ConsoleName | null,
  ): Promise<
    | [ReadonlyMap<ConsoleName, ReadonlySet<MediaName>>, undefined]
    | [
        undefined,
        ComputeConsoleNameToMediaNamesDictionaryFromDiffFileEntriesError,
      ]
  > {
    const dictionary: Map<ConsoleName, Set<MediaName>> = new Map();

    for (const [mediaName, mediaNameDiffDirpath] of this._paths.dirs.project
      .diffs["content-targets"].media.names) {
      const [mediaNameDiffDirEntries, mediaNameDiffReaddirError] =
        await ls(mediaNameDiffDirpath);
      if (mediaNameDiffReaddirError)
        return [undefined, mediaNameDiffReaddirError];

      for (const entry of mediaNameDiffDirEntries) {
        if (!entry.is.file) continue;
        const consoleName = tryBuildConsoleNameFromDiffFilename(entry.name);
        if (consoleName === null) continue;

        const mediaNames = dictionary.get(consoleName);

        if (!mediaNames) dictionary.set(consoleName, new Set([mediaName]));
        else mediaNames.add(mediaName);
      }
    }

    return [dictionary, undefined];
  }

  public debug(): string {
    return JSON.stringify(this._paths, undefined, 2);
  }
}

export default GenericDevicePaths;
