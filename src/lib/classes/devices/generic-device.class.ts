import path from "path";
import {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../constants/content-targets/content-target-names.constants.js";
import {
  FS,
  SFTP,
} from "../../constants/file-io/file-io-strategies.constants.js";
import { ES_DE_GAMELIST_NAME } from "../../constants/titles/title-name-build-strategies.constants.js";
import buildGenericDevicePathsUsingDefaultStrategy from "../../helpers/classes/devices/generic-device/build/paths/build-generic-device-paths-using-default-strategy.helper.js";
import writeEsDeGamelistsDiffs from "../../helpers/classes/devices/generic-device/diff/write-es-de-gamelists-diffs.helper.js";
import writeMediaDiffs from "../../helpers/classes/devices/generic-device/diff/write-media-diffs.helper.js";
import writeRomsDiffs from "../../helpers/classes/devices/generic-device/diff/write-roms-diffs.helper.js";
import writeEsDeGamelistsLists from "../../helpers/classes/devices/generic-device/list/write-es-de-gamelists-lists.helper.js";
import writeMediaLists from "../../helpers/classes/devices/generic-device/list/write-media-lists.helper.js";
import writeRomsLists from "../../helpers/classes/devices/generic-device/list/write-roms-lists.helper.js";
import writeDuplicateRomsFile from "../../helpers/classes/devices/generic-device/logs/write-duplicate-roms-file.helper.js";
import writeScrappedRomsFile from "../../helpers/classes/devices/generic-device/logs/write-scrapped-roms-file.helper.js";
import populateConsoleTitlesUsingGamelistXmlNodes from "../../helpers/classes/devices/generic-device/populate/populate-console-titles-using-gamelist-xml-nodes.helper.js";
import populateConsoleTitlesUsingMediaDirectoryEntries from "../../helpers/classes/devices/generic-device/populate/populate-console-titles-using-media-directory-entries.helper.js";
import populateConsoleTitlesUsingRomDirectoryEntries from "../../helpers/classes/devices/generic-device/populate/populate-console-titles-using-rom-directory-entries.helper.js";
import syncEsDeGamelists from "../../helpers/classes/devices/generic-device/sync/sync-es-de-gamelists.helper.js";
import syncMedia from "../../helpers/classes/devices/generic-device/sync/sync-media.helper.js";
import syncRoms from "../../helpers/classes/devices/generic-device/sync/sync-roms.helper.js";
import createEmptyFile, {
  type CreateEmptyFileError,
} from "../../helpers/extras/fs/create-empty-file.helper.js";
import deleteFile, {
  type DeleteFileError,
} from "../../helpers/extras/fs/delete-file.helper.js";
import type { ExistsFalseErrors } from "../../helpers/extras/fs/exists.helper.js";
import fileExists, {
  type FileExistsError,
} from "../../helpers/extras/fs/file-exists.helper.js";
import mutateConsolesUsingDefaultStrategy from "../../helpers/mutate/consoles/mutate-consoles-using-default-strategy.helper.js";
import type { GenericDeviceOpts } from "../../interfaces/classes/devices/generic-device/generic-device-opts.interface.js";
import type { GenericDevicePaths } from "../../interfaces/classes/devices/generic-device/paths/generic-device-paths.interface.js";
import type { Debug } from "../../interfaces/debug.interface.js";
import type { Device } from "../../interfaces/device.interface.js";
import type { Environment } from "../../interfaces/env/environment.interface.js";
import type {
  ConnectMethodError as FileIOConnectMethodError,
  FileIO,
  DisconnectMethodError as FileIODisconnectMethodError,
} from "../../interfaces/file-io.interface.js";
import databasePaths from "../../objects/database-paths.object.js";
import environment from "../../objects/environment.object.js";
import logger from "../../objects/logger.object.js";
import type { ConsoleName } from "../../types/consoles/console-name.type.js";
import type { Consoles } from "../../types/consoles/consoles.type.js";
import type { DeepPartial } from "../../types/deep-partial.type.js";
import type { TitleNameBuildStrategy } from "../../types/titles/title-name-build-strategy.type.js";
import type { ValidateMethodError as ValidateDatabasePathsMethodError } from "../database-paths.class.js";
import Console from "../entities/console.class.js";
import DeviceContentTargetsSkipFlags from "../entities/device-content-targets-skip-flags.class.js";
import AppValidationError from "../errors/app-validation-error.class.js";
import FileIOExistsError from "../errors/file-io-exists-error.class.js";
import FileIONotFoundError from "../errors/file-io-not-found-error.class.js";
import FileIOExtras from "../file-io/file-io-extras.class.js";
import Fs from "../file-io/fs.class.js";
import Sftp from "../file-io/sftp.class.js";
import SftpClient from "../sftp/sftp-client.class.js";
import ls from "../../helpers/extras/fs/ls.helper.js";
import type { ReaddirError } from "../../helpers/wrappers/modules/fs/readdir.helper.js";
import type { MediaName } from "../../types/media/media-name.type.js";
import isConsoleName from "../../helpers/typescript/guards/is-console-name.helper.js";

const fsExtras = {
  writeDuplicateRomsFile,
  writeScrappedRomsFile,
  createEmptyFile,
  fileExists,
  deleteFile,
  ls,
};

type ListMethodError =
  SyncedFileExistsMethodError | AppValidationError | DeleteFileError;

type DiffMethodError =
  | SyncedFileExistsMethodError
  | FileIOExistsError
  | ValidateDatabasePathsMethodError;

type SyncMethodError =
  | SyncedFileExistsMethodError
  | FileIOExistsError
  | AppValidationError
  | CreateEmptyFileError;

type SyncedFileExistsMethodError = FileExistsError | ExistsFalseErrors;

type ClearProjectDiffDirsError = ReaddirError | DeleteFileError;

type UpdateConsoleMediaNamesAndPathsFromProjectDiffMediaNameFileEntriesError =
  ReaddirError;

class GenericDevice implements Device, Debug {
  ConnectMethodErrorType!: FileIOConnectMethodError;
  DisconnectMethodErrorType!: FileIODisconnectMethodError;

  ListMethodErrorType!: ListMethodError;
  DiffMethodErrorType!: DiffMethodError;
  SyncMethodErrorType!: SyncMethodError;

  private _name: string;
  private _opts: GenericDeviceOpts;
  private _paths: GenericDevicePaths;
  private _consoles: Consoles;
  private _contentTargetSkipFlags: DeviceContentTargetsSkipFlags;
  private _titleNameBuildStrategy: TitleNameBuildStrategy;
  private _fileIOExtras: FileIOExtras;

  public constructor(
    name: string,
    envData: Environment["device"]["data"][string],
    opts?: DeepPartial<GenericDeviceOpts>,
  ) {
    this._name = name;
    this._titleNameBuildStrategy =
      envData.generic.populate.titles.name.build.strategy.name;

    this._opts = {
      build: {
        paths: {
          deviceEnvDataToGenericDevicePathsFn:
            buildGenericDevicePathsUsingDefaultStrategy,
        },
      },
      mutate: {
        consoles: {
          fn: mutateConsolesUsingDefaultStrategy,
        },
      },
    };

    if (opts?.build?.paths?.deviceEnvDataToGenericDevicePathsFn)
      this._opts.build.paths.deviceEnvDataToGenericDevicePathsFn =
        opts.build.paths.deviceEnvDataToGenericDevicePathsFn;
    if (opts?.mutate?.consoles?.fn)
      this._opts.mutate.consoles.fn = opts.mutate.consoles.fn;

    this._paths = this._opts.build.paths.deviceEnvDataToGenericDevicePathsFn(
      this._name,
      envData,
    );

    let fileIO: FileIO;

    switch (envData.generic.fileIO.strategy.name) {
      case FS:
        fileIO = new Fs(envData.generic.fileIO.strategy.data.fs.crud.strategy);
        break;
      case SFTP:
        fileIO = new Sftp(
          new SftpClient(
            this._name,
            envData.generic.fileIO.strategy.data.sftp.credentials,
          ),
        );
        break;
    }

    this._fileIOExtras = new FileIOExtras(fileIO);

    this._consoles = new Map<ConsoleName, Console>();
    for (const [, consoleEnvData] of Object.entries(
      envData.generic.consoles.data,
    )) {
      const newConsole = new Console(
        consoleEnvData.name,
        consoleEnvData["content-targets"].media.names,
      );
      this._consoles.set(consoleEnvData.name, newConsole);
    }

    const uniqueContentTargetNames = [
      ...new Set(envData.generic["content-targets"].names),
    ];

    this._contentTargetSkipFlags = new DeviceContentTargetsSkipFlags();

    if (uniqueContentTargetNames.includes(ROMS))
      this._contentTargetSkipFlags.addSkipFlag(ROMS);
    if (uniqueContentTargetNames.includes(MEDIA))
      this._contentTargetSkipFlags.addSkipFlag(MEDIA);
    if (uniqueContentTargetNames.includes(ES_DE_GAMELISTS))
      this._contentTargetSkipFlags.addSkipFlag(ES_DE_GAMELISTS);

    logger.debug(this.debug());
  }

  connect: () => Promise<FileIOConnectMethodError | undefined> = async () => {
    return await this._fileIOExtras.fileIO.connect();
  };

  disconnect: () => Promise<FileIODisconnectMethodError | undefined> =
    async () => {
      return await this._fileIOExtras.fileIO.disconnect();
    };

  list: () => Promise<ListMethodError | undefined> = async () => {
    const [syncedFileExists, syncedFileExistsError] =
      await this.syncedFileExists();

    if (syncedFileExistsError) {
      this._contentTargetSkipFlags.skipAllContentTargets();
      return syncedFileExistsError;
    }

    await this.write.lists();
    if (!syncedFileExists) return undefined;

    if (!this._contentTargetSkipFlags.canProcessAllContentTargets())
      return new AppValidationError(
        `One or more content targets got skipped during the listing process. Cant't delete synced file until all declare content targets are listed properly.`,
      );
    if (!this.canFullyProcessAllConsoles())
      return new AppValidationError(
        `Not all consoles for device ${this._name} were fully listed. Can't delete synced file until ALL are consoles are fully listed.`,
      );

    logger.info(
      `All consoles for device ${this._name} had their content targets fully listed. Deleting "synced" file.`,
    );

    const deleteSyncedFileError = await fsExtras.deleteFile(
      this._paths.files.project.synced,
    );

    if (deleteSyncedFileError) return deleteSyncedFileError;
  };

  diff: () => Promise<DiffMethodError | undefined> = async () => {
    const [syncedFileExists, syncedFileExistsError] =
      await this.syncedFileExists();

    if (syncedFileExistsError) {
      this._contentTargetSkipFlags.skipAllContentTargets();
      return syncedFileExistsError;
    }

    if (syncedFileExists) {
      this._contentTargetSkipFlags.skipAllContentTargets();
      return new FileIOExistsError(
        `"Synced" file exists device ${this._name}. This means the last action you did against this device was to sync it. This also means that you haven't listed all consoles yet in "list mode". Please execute that mode before attempting to diff this device. Will "ban" this device (skip all content-targets).`,
      );
    }

    const databaseValidationError = await databasePaths.validate();
    if (databaseValidationError) return databaseValidationError;

    await this.populate();
    this.mutate();
    await this.write.diffs();
  };

  sync: () => Promise<SyncMethodError | undefined> = async () => {
    const [syncedFileExists, syncedFileExistsError] =
      await this.syncedFileExists();

    if (syncedFileExistsError) {
      this._contentTargetSkipFlags.skipAllContentTargets();
      return syncedFileExistsError;
    }

    if (syncedFileExists) {
      this._contentTargetSkipFlags.skipAllContentTargets();
      return new FileIOExistsError(
        `Empty "synced" file present in device ${this._name} directory. This means the last action you did against ${this._name} was to sync it. In order to avoid the loss of game metadata, it is highly recommended to run the "list" mode for all consoles before running the "sync" mode again. Will "ban" this device (skip all content-targets).`,
      );
    }

    const databaseValidationError = await databasePaths.validate();
    if (databaseValidationError) return databaseValidationError;

    await this.write.sync();

    if (!this._contentTargetSkipFlags.canProcessAllContentTargets())
      return new AppValidationError(
        `One or more content targets got skipped during the sync-ing process. Will NOT create "synced" file until ALL content targets declared for this device are synced properly.`,
      );
    if (!this.canFullyProcessAllConsoles())
      return new AppValidationError(
        `Some consoles from device ${this._name} failed to sync their all of their content. Will NOT create "synced" file until ALL consoles have ALL their content synced.`,
      );

    if (environment.options.simulate.sync) return undefined;

    logger.info(
      `All consoles had their content data synced successfully. Creating empty "synced" file to prohibit a new sync until a successful "list mode" against ALL registered consoles is done.`,
    );

    const createSyncedFileError = await fsExtras.createEmptyFile(
      this._paths.files.project.synced,
    );
    if (createSyncedFileError) return createSyncedFileError;
  };

  name: () => string = () => {
    return this._name;
  };

  consoles: () => Consoles = () => {
    return this._consoles;
  };

  populate: () => Promise<void> = async () => {
    if (
      this._contentTargetSkipFlags.canProcess(ES_DE_GAMELISTS) ||
      this._titleNameBuildStrategy === ES_DE_GAMELIST_NAME
    )
      await populateConsoleTitlesUsingGamelistXmlNodes(
        this._consoles,
        this._titleNameBuildStrategy,
      );

    if (this._contentTargetSkipFlags.canProcess(MEDIA))
      await populateConsoleTitlesUsingMediaDirectoryEntries(this._consoles);

    if (this._contentTargetSkipFlags.canProcess(ROMS))
      await populateConsoleTitlesUsingRomDirectoryEntries(
        this._consoles,
        this._titleNameBuildStrategy,
      );
  };

  mutate: () => void = () => {
    this._opts.mutate.consoles.fn(this._consoles);
    for (const [, konsole] of this._consoles) konsole.update();
    this._updateConsolePathsUsingMediaNames();
  };

  write = {
    lists: async (): Promise<void> => {
      if (this._contentTargetSkipFlags.canProcess(ROMS)) {
        const pathsValidationError = await writeRomsLists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(ROMS);
      }

      if (this._contentTargetSkipFlags.canProcess(MEDIA)) {
        const updateConsolePathsError =
          await this._updateConsoleMediaNamesAndPathsFromProjectDiffMediaNameFileEntries();
        if (updateConsolePathsError) {
          this._contentTargetSkipFlags.skip(MEDIA);
          return;
        }

        const pathsValidationError = await writeMediaLists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(MEDIA);
      }

      if (this._contentTargetSkipFlags.canProcess(ES_DE_GAMELISTS)) {
        const pathsValidationError = await writeEsDeGamelistsLists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError)
          this._contentTargetSkipFlags.skip(ES_DE_GAMELISTS);
      }
    },
    diffs: async (): Promise<void> => {
      const clearProjectDiffDirsError = await this._clearProjectDiffDirs();
      if (clearProjectDiffDirsError)
        this._contentTargetSkipFlags.skipAllContentTargets();

      if (this._contentTargetSkipFlags.canProcess(ROMS)) {
        const pathsValidationError = await writeRomsDiffs(
          this._paths,
          this._consoles,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(ROMS);

        const writeDuplicatesError = await fsExtras.writeDuplicateRomsFile(
          this._consoles,
          this._paths.files.project.logs.duplicates,
        );
        if (writeDuplicatesError) logger.error(writeDuplicatesError.toString());

        const writeScrappedError = await fsExtras.writeScrappedRomsFile(
          this._consoles,
          this._paths.files.project.logs.scrapped,
        );
        if (writeScrappedError) logger.error(writeScrappedError.toString());
      }

      if (this._contentTargetSkipFlags.canProcess(MEDIA)) {
        const pathsValidationError = await writeMediaDiffs(
          this._paths,
          this._consoles,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(MEDIA);
      }

      if (this._contentTargetSkipFlags.canProcess(ES_DE_GAMELISTS)) {
        const pathsValidationError = await writeEsDeGamelistsDiffs(
          this._paths,
          this._consoles,
        );
        if (pathsValidationError)
          this._contentTargetSkipFlags.skip(ES_DE_GAMELISTS);
      }
    },
    sync: async (): Promise<void> => {
      if (this._contentTargetSkipFlags.canProcess(ROMS)) {
        const pathsValidationError = await syncRoms(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(ROMS);
      }

      if (this._contentTargetSkipFlags.canProcess(MEDIA)) {
        const updateConsolePathsError =
          await this._updateConsoleMediaNamesAndPathsFromProjectDiffMediaNameFileEntries();
        if (updateConsolePathsError) {
          this._contentTargetSkipFlags.skip(MEDIA);
          return;
        }

        const pathsValidationError = await syncMedia(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(MEDIA);
      }

      if (this._contentTargetSkipFlags.canProcess(ES_DE_GAMELISTS)) {
        const pathsValidationError = await syncEsDeGamelists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError)
          this._contentTargetSkipFlags.skip(ES_DE_GAMELISTS);
      }
    },
  };

  debug: () => string = () => {
    let content = `${this._name} { `;

    content += `name: ${this._name}, `;
    content += `content-targets: ${Object.entries(this._contentTargetSkipFlags)
      .filter(([, skip]) => !skip)
      .map(([c]) => c)
      .join(", ")}, `;

    for (const [, konsole] of this._consoles)
      content += `${konsole.name}-media-names: ${konsole.mediaNames.keys().toArray().join(", ")} `;

    content += "}";
    return content;
  };

  private syncedFileExists: () => Promise<
    [boolean, undefined] | [undefined, SyncedFileExistsMethodError]
  > = async () => {
    const [fileExistsResult, fileExistsError] = await fsExtras.fileExists(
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

  private canFullyProcessAllConsoles: () => boolean = () => {
    return this._consoles
      .values()
      .every((konsole) =>
        konsole.contentTargetSkipFlags.canProcessAllContentTargets(),
      );
  };

  private _updateConsolePathsUsingMediaNames: () => void = () => {
    for (const [, konsole] of this._consoles) {
      this._updateConsoleContentTargetMediaDirpathsUsingMediaNames(konsole);
      this._updateProjectMediaDirpathsUsingMediaNames(konsole.mediaNames);
      this._updateConsoleProjectMediaFilepathsUsingMediaNames(konsole);
    }
  };

  private _updateConsoleMediaNamesAndPathsFromProjectDiffMediaNameFileEntries: () => Promise<
    | UpdateConsoleMediaNamesAndPathsFromProjectDiffMediaNameFileEntriesError
    | undefined
  > = async () => {
    const deviceMediaNames = this._consoles
      .values()
      .reduce<Set<MediaName>>((pv, cv) => {
        const consoleMediaNames = cv.mediaNames;
        for (const consoleMediaName of consoleMediaNames)
          pv.add(consoleMediaName);
        return pv;
      }, new Set());

    for (const mediaName of deviceMediaNames) {
      const mediaNameDiffDirpath =
        this._paths.dirs.project.diffs["content-targets"].media.names[
          mediaName
        ];
      if (!mediaNameDiffDirpath) continue;

      const [mediaNameDiffDirEntries, mediaNameDiffReaddirError] =
        await fsExtras.ls(mediaNameDiffDirpath);
      if (mediaNameDiffReaddirError) return mediaNameDiffReaddirError;

      for (const entry of mediaNameDiffDirEntries) {
        if (!entry.is.file) continue;
        if (!entry.name.includes(".diff.txt")) continue;

        const [consoleName] = entry.name.split(".");
        if (!consoleName || !isConsoleName(consoleName)) continue;

        const konsole = this._consoles.get(consoleName);
        if (!konsole) continue;

        konsole.addMediaName(mediaName);
      }
    }

    this._updateConsolePathsUsingMediaNames();
  };

  private _updateProjectMediaDirpathsUsingMediaNames: (
    mediaNames: ReadonlySet<MediaName>,
  ) => void = (mediaNames) => {
    const mediaLists = this._paths.dirs.project.lists["content-targets"].media;
    const mediaDiffs = this._paths.dirs.project.diffs["content-targets"].media;
    const mediaFailed =
      this._paths.dirs.project.failed["content-targets"].media;

    const mediaNamesListsSet = new Set(
      Object.keys(mediaLists.names as MediaName[]),
    );
    const mediaNamesDiffsSet = new Set(
      Object.keys(mediaDiffs.names as MediaName[]),
    );
    const mediaNamesFailedSet = new Set(
      Object.keys(mediaFailed.names as MediaName[]),
    );

    const listsMediaNamesToAdd = mediaNames.difference(mediaNamesListsSet);
    const diffsMediaNamesToAdd = mediaNames.difference(mediaNamesDiffsSet);
    const failedMediaNamesToAdd = mediaNames.difference(mediaNamesFailedSet);

    for (const mediaName of listsMediaNamesToAdd)
      mediaLists.names[mediaName] = path.join(mediaLists.base, mediaName);
    for (const mediaName of diffsMediaNamesToAdd)
      mediaDiffs.names[mediaName] = path.join(mediaDiffs.base, mediaName);
    for (const mediaName of failedMediaNamesToAdd)
      mediaFailed.names[mediaName] = path.join(mediaFailed.base, mediaName);
  };

  private _updateConsoleProjectMediaFilepathsUsingMediaNames: (
    konsole: Console,
  ) => void = (konsole) => {
    const mediaListsDirPath =
      this._paths.dirs.project.lists["content-targets"].media.base;
    const mediaDiffsDirPath =
      this._paths.dirs.project.diffs["content-targets"].media.base;
    const mediaFailedDirPath =
      this._paths.dirs.project.failed["content-targets"].media.base;

    const consoleMediaProjectListsFilePaths =
      this._paths.files.project.lists.media.consoles[konsole.name];

    const consoleMediaProjectDiffsFilePaths =
      this._paths.files.project.diffs.media.consoles[konsole.name];

    const consoleMediaProjectFailedFilePaths =
      this._paths.files.project.failed.media.consoles[konsole.name];

    for (const extraMediaName of konsole.mediaNames) {
      if (consoleMediaProjectListsFilePaths)
        consoleMediaProjectListsFilePaths[extraMediaName] = path.join(
          mediaListsDirPath,
          extraMediaName,
          `${konsole.name}.list.txt`,
        );

      if (consoleMediaProjectDiffsFilePaths)
        consoleMediaProjectDiffsFilePaths[extraMediaName] = path.join(
          mediaDiffsDirPath,
          extraMediaName,
          `${konsole.name}.diff.txt`,
        );

      if (consoleMediaProjectFailedFilePaths)
        consoleMediaProjectFailedFilePaths[extraMediaName] = path.join(
          mediaFailedDirPath,
          extraMediaName,
          `${konsole.name}.failed.txt`,
        );
    }
  };

  private _updateConsoleContentTargetMediaDirpathsUsingMediaNames: (
    konsole: Console,
  ) => void = (konsole) => {
    const consoleMediaContentTargetDirPaths =
      this._paths.dirs["content-targets"].media.consoles[konsole.name];

    for (const extraMediaName of konsole.mediaNames)
      if (consoleMediaContentTargetDirPaths)
        consoleMediaContentTargetDirPaths.names[extraMediaName] = path.join(
          consoleMediaContentTargetDirPaths.base,
          extraMediaName,
        );
  };

  private _clearProjectDiffDirs: () => Promise<
    ClearProjectDiffDirsError | undefined
  > = async () => {
    const [romEntries, romEntriesReaddirError] = await fsExtras.ls(
      this._paths.dirs.project.diffs["content-targets"].roms,
    );
    if (romEntriesReaddirError) return romEntriesReaddirError;

    for (const romEntry of romEntries) {
      if (!romEntry.is.file) continue;
      const deleteFileError = await fsExtras.deleteFile(romEntry.path);
      if (deleteFileError) return deleteFileError;
    }

    const [mediaEntries, mediaEntriesReaddirError] = await fsExtras.ls(
      this._paths.dirs.project.diffs["content-targets"].media.base,
    );
    if (mediaEntriesReaddirError) return mediaEntriesReaddirError;

    for (const mediaEntry of mediaEntries) {
      if (!mediaEntry.is.dir) continue;

      const [mediaNameEntries, mediaNameEntriesError] = await fsExtras.ls(
        mediaEntry.path,
      );
      if (mediaNameEntriesError) return mediaNameEntriesError;

      for (const mediaNameEntry of mediaNameEntries) {
        if (!mediaNameEntry.is.file) continue;
        const deleteFileError = await fsExtras.deleteFile(mediaNameEntry.path);
        if (deleteFileError) return deleteFileError;
      }
    }

    const [gamelistEntries, gamelistEntriesReaddirError] = await fsExtras.ls(
      this._paths.dirs.project.diffs["content-targets"]["es-de-gamelists"],
    );
    if (gamelistEntriesReaddirError) return gamelistEntriesReaddirError;

    for (const gamelistEntry of gamelistEntries) {
      if (!gamelistEntry.is.file) continue;
      const deleteFileError = await fsExtras.deleteFile(gamelistEntry.path);
      if (deleteFileError) return deleteFileError;
    }
  };
}

export default GenericDevice;
