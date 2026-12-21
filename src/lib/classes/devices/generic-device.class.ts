import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../constants/content-targets/content-target-names.constants.js";
import {
  FS,
  SFTP,
} from "../../constants/file-io/file-io-strategies.constants.js";
import { ES_DE_GAMELIST_NAME } from "../../constants/titles/title-name-build-strategies.constants.js";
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
import mutateConsolesUsingDefaultStrategy from "../../helpers/mutate/consoles/mutate-consoles-using-default-strategy.helper.js";
import type { GenericDeviceOpts } from "../../interfaces/classes/devices/generic-device/generic-device-opts.interface.js";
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
import FileIOExtras from "../file-io/file-io-extras.class.js";
import Fs from "../file-io/fs.class.js";
import Sftp from "../file-io/sftp.class.js";
import SftpClient from "../sftp/sftp-client.class.js";
import ls from "../../helpers/extras/fs/ls.helper.js";
import type { MediaName } from "../../types/media/media-name.type.js";
import type GenericDevicePaths from "./generic-device-paths.class.js";
import type {
  ComputeConsoleNameToMediaNamesDictionaryFromDiffFileEntriesError,
  CreateSyncedFileMethodError,
  DeleteSyncedFileMethodError,
  SyncedFileExistsMethodError,
} from "./generic-device-paths.class.js";
import addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy from "../../helpers/mutate/devices/generic-device-paths/add-paths-to-generic-device-paths-with-console-name-to-media-names-set-dictionary-using-default-strategy.helper.js";
import buildGenericDevicePaths from "../../helpers/classes/devices/generic-device-paths/build-generic-device-paths.helper.js";
import buildConsoleNameFromDiffFilenameUsingDefaultStrategy from "../../helpers/build/consoles/build-console-name-from-diff-filename-using-default-strategy.helper.js";
import populateConsoleTitlesUsingUpdateDirectoryEntries from "../../helpers/classes/devices/generic-device/populate/populate-console-titles-using-update-directory-entries.helper.js";
import populateConsoleTitlesUsingDlcDirectoryEntries from "../../helpers/classes/devices/generic-device/populate/populate-console-titles-using-dlc-directory-entries.helper.js";
import writeUpdatesLists from "../../helpers/classes/devices/generic-device/list/write-updates-lists.helper.js";
import writeDlcsLists from "../../helpers/classes/devices/generic-device/list/write-dlcs-lists.helper.js";
import writeUpdatesDiffs from "../../helpers/classes/devices/generic-device/diff/write-updates-diffs.helper.js";
import writeDlcsDiffs from "../../helpers/classes/devices/generic-device/diff/write-dlcs-diffs.helper.js";
import syncUpdates from "../../helpers/classes/devices/generic-device/sync/sync-updates.helper.js";
import syncDlcs from "../../helpers/classes/devices/generic-device/sync/sync-dlcs.helper.js";

const fsExtras = {
  writeDuplicateRomsFile,
  writeScrappedRomsFile,
  ls,
};

type ListMethodError =
  | SyncedFileExistsMethodError
  | AppValidationError
  | DeleteSyncedFileMethodError;

type DiffMethodError =
  | SyncedFileExistsMethodError
  | FileIOExistsError
  | ValidateDatabasePathsMethodError;

type SyncMethodError =
  | SyncedFileExistsMethodError
  | FileIOExistsError
  | AppValidationError
  | CreateSyncedFileMethodError;

type UpdatePathsWithMediaDiffFilenamesError =
  ComputeConsoleNameToMediaNamesDictionaryFromDiffFileEntriesError;

class GenericDevice implements Device {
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
      mutate: {
        consoles: {
          fn: mutateConsolesUsingDefaultStrategy,
        },
        paths: {
          addWithConsoleNameToMediaNamesSetDictionary:
            addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy,
        },
      },
      build: {
        consoles: {
          tryBuildConsoleNameFromDiffFilename:
            buildConsoleNameFromDiffFilenameUsingDefaultStrategy,
        },
      },
    };

    if (opts?.mutate?.consoles?.fn)
      this._opts.mutate.consoles.fn = opts.mutate.consoles.fn;
    if (opts?.mutate?.paths?.addWithConsoleNameToMediaNamesSetDictionary)
      this._opts.mutate.paths.addWithConsoleNameToMediaNamesSetDictionary =
        opts.mutate.paths.addWithConsoleNameToMediaNamesSetDictionary;
    if (opts?.build?.consoles?.tryBuildConsoleNameFromDiffFilename)
      this._opts.build.consoles.tryBuildConsoleNameFromDiffFilename =
        opts.build.consoles.tryBuildConsoleNameFromDiffFilename;

    this._paths = buildGenericDevicePaths(
      this._name,
      envData,
      this._opts.mutate.paths.addWithConsoleNameToMediaNamesSetDictionary,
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
    for (const [, consoleEnvData] of envData.generic.consoles.data) {
      const newConsole = new Console(
        consoleEnvData.name,
        consoleEnvData["content-targets"][MEDIA].names,
      );
      this._consoles.set(consoleEnvData.name, newConsole);
    }

    const uniqueContentTargetNames = [
      ...new Set(envData.generic["content-targets"].names),
    ];

    this._contentTargetSkipFlags = new DeviceContentTargetsSkipFlags();
    for (const ctn of uniqueContentTargetNames)
      this._contentTargetSkipFlags.addSkipFlag(ctn);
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
      await this._paths.syncedFileExists();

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

    const deleteSyncedFileError = await this._paths.deleteSyncedFile();
    if (deleteSyncedFileError) return deleteSyncedFileError;
  };

  diff: () => Promise<DiffMethodError | undefined> = async () => {
    const [syncedFileExists, syncedFileExistsError] =
      await this._paths.syncedFileExists();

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
      await this._paths.syncedFileExists();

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

    const createSyncedFileError = await this._paths.createSyncedFile();
    if (createSyncedFileError) return createSyncedFileError;
  };

  private get consoleNamesToMediaNamesSetDictionary(): ReadonlyMap<
    ConsoleName,
    ReadonlySet<MediaName>
  > {
    const map: Map<ConsoleName, ReadonlySet<MediaName>> = new Map();
    for (const [, konsole] of this._consoles)
      map.set(konsole.name, konsole.mediaNames);
    return map;
  }

  private populate: () => Promise<void> = async () => {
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

    if (this._contentTargetSkipFlags.canProcess(UPDATES))
      await populateConsoleTitlesUsingUpdateDirectoryEntries(this._consoles);

    if (this._contentTargetSkipFlags.canProcess(DLCS))
      await populateConsoleTitlesUsingDlcDirectoryEntries(this._consoles);
  };

  private mutate: () => void = () => {
    this._opts.mutate.consoles.fn(this._consoles);
    for (const [, konsole] of this._consoles) konsole.update();
    this._opts.mutate.paths.addWithConsoleNameToMediaNamesSetDictionary(
      this._paths,
      this.consoleNamesToMediaNamesSetDictionary,
    );
  };

  private write = {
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
          await this.updatePathsWithMediaDiffFilenames();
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

      if (this._contentTargetSkipFlags.canProcess(UPDATES)) {
        const pathsValidationError = await writeUpdatesLists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(UPDATES);
      }

      if (this._contentTargetSkipFlags.canProcess(DLCS)) {
        const pathsValidationError = await writeDlcsLists(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(DLCS);
      }
    },
    diffs: async (): Promise<void> => {
      const clearProjectDiffDirsError =
        await this._paths.clearProjectDiffDirs();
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
          this._paths.projectLogsDuplicatesFilepath,
        );
        if (writeDuplicatesError) logger.error(writeDuplicatesError.toString());

        const writeScrappedError = await fsExtras.writeScrappedRomsFile(
          this._consoles,
          this._paths.projectLogsScrappedFilepath,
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

      if (this._contentTargetSkipFlags.canProcess(UPDATES)) {
        const pathsValidationError = await writeUpdatesDiffs(
          this._paths,
          this._consoles,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(UPDATES);
      }

      if (this._contentTargetSkipFlags.canProcess(DLCS)) {
        const pathsValidationError = await writeDlcsDiffs(
          this._paths,
          this._consoles,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(DLCS);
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
          await this.updatePathsWithMediaDiffFilenames();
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

      if (this._contentTargetSkipFlags.canProcess(UPDATES)) {
        const pathsValidationError = await syncUpdates(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(UPDATES);
      }

      if (this._contentTargetSkipFlags.canProcess(DLCS)) {
        const pathsValidationError = await syncDlcs(
          this._paths,
          this._consoles,
          this._fileIOExtras,
        );
        if (pathsValidationError) this._contentTargetSkipFlags.skip(DLCS);
      }
    },
  };

  private canFullyProcessAllConsoles: () => boolean = () => {
    return this._consoles
      .values()
      .every((konsole) => konsole.contentTargetSkipFlags.canProcessAll());
  };

  private updatePathsWithMediaDiffFilenames: () => Promise<
    UpdatePathsWithMediaDiffFilenamesError | undefined
  > = async () => {
    const [
      consoleNamesToMediaNamesDictionaryFromDiffFileEntries,
      computeDictionaryError,
    ] =
      await this._paths.computeConsoleNameToMediaNamesDictionaryFromDiffFileEntries(
        this._opts.build.consoles.tryBuildConsoleNameFromDiffFilename,
      );

    if (computeDictionaryError) return computeDictionaryError;

    for (const [
      consoleName,
      mediaNames,
    ] of consoleNamesToMediaNamesDictionaryFromDiffFileEntries) {
      const konsole = this._consoles.get(consoleName);
      if (!konsole) continue;

      for (const mediaName of mediaNames) konsole.addMediaName(mediaName);
    }

    this._opts.mutate.paths.addWithConsoleNameToMediaNamesSetDictionary(
      this._paths,
      this.consoleNamesToMediaNamesSetDictionary,
    );
  };
}

export default GenericDevice;
