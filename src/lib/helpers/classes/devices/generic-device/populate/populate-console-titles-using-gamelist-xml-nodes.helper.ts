import Rom from "../../../../../classes/entities/rom.class.js";
import { ES_DE_GAMELISTS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import {
  FOLDER,
  GAME,
} from "../../../../../constants/es-de-gamelists/es-de-gamelist-item-types.constants.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import {
  ES_DE_GAMELIST_NAME,
  ROM_FILENAME,
} from "../../../../../constants/titles/title-name-build-strategies.constants.js";
import databasePaths from "../../../../../objects/database-paths.object.js";
import dbEsDeGamelistItemFields from "../../../../../objects/es-de-gamelists/db-es-de-gamelist-item-fields.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import type { TitleNameBuildStrategy } from "../../../../../types/titles/title-name-build-strategy.type.js";
import buildBasenameAndExtensionFromFilename from "../../../../build/fs/build-basename-and-extension-from-filename.helper.js";
import fileExists from "../../../../extras/fs/file-exists.helper.js";
import buildEsDeGamelistEntryFromGamelistChildXmlNode from "../build/es-de-gamelists/build-es-de-gamelist-entry-from-gamelist-child-xml-node.helper.js";
import buildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFile from "../build/xml/build-es-de-gamelist-root-xml-node-children-from-gamelist-xml-file.helper.js";

const fsExtras = {
  fileExists,
};

const populateConsoleTitlesUsingGamelistXmlNodes = async (
  consoles: Consoles,
  titleNameBuildStrategy: TitleNameBuildStrategy,
): Promise<void> => {
  for (const [, konsole] of consoles) {
    const dbPath = databasePaths.getConsoleEsDeGamelistDatabaseFilePath(
      konsole.name,
    );

    const [fileExistsResult, fileExistsError] = await fsExtras.fileExists(
      dbPath,
      READ,
    );

    if (fileExistsError) {
      konsole.contentTargetSkipFlags.skip({
        type: ES_DE_GAMELISTS,
        payload: {},
      });
      continue;
    }

    if (!fileExistsResult.exists) {
      konsole.contentTargetSkipFlags.skip({
        type: ES_DE_GAMELISTS,
        payload: {},
      });
      continue;
    }

    const [dbEsDeGamelistXmlNodes, xmlBuildError] =
      await buildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFile(dbPath);

    if (xmlBuildError) {
      konsole.contentTargetSkipFlags.skip({
        type: ES_DE_GAMELISTS,
        payload: {},
      });
      continue;
    }

    const dbGameXmlNodes = dbEsDeGamelistXmlNodes.gameList?.at(0)?.game || [];
    const dbFolderXmlNodes =
      dbEsDeGamelistXmlNodes.gameList?.at(0)?.folder || [];

    for (const gameXmlNode of dbGameXmlNodes) {
      const path = gameXmlNode.path?.at(0);
      if (!path) continue;

      const pathSegments = path.split("/");
      const filename = pathSegments.at(-1);
      const dirname = pathSegments.at(-2);
      if (!filename || !dirname) continue;

      const { basename } = buildBasenameAndExtensionFromFilename(filename);
      const basenameWithoutLabels = basename.split("(").at(0)?.trim();
      if (!basename || !basenameWithoutLabels) continue;

      const isInsideRomDirectory = basename.includes(dirname);
      const fstype = isInsideRomDirectory ? DIR : FILE;

      const name = gameXmlNode.name?.at(0);

      let titleName: string;
      switch (titleNameBuildStrategy) {
        case ROM_FILENAME:
          titleName = basenameWithoutLabels;
          break;
        case ES_DE_GAMELIST_NAME:
          if (typeof name !== "undefined" && name !== basename)
            titleName = name;
          else titleName = basenameWithoutLabels;
          break;
      }

      const buildEsDeGamelistEntryResult =
        buildEsDeGamelistEntryFromGamelistChildXmlNode(
          gameXmlNode,
          dbEsDeGamelistItemFields,
        );
      if (typeof buildEsDeGamelistEntryResult === "undefined") continue;

      const [, esDeGamelistItem] = buildEsDeGamelistEntryResult;
      konsole.addEsDeGamelistItem(titleName, basename, GAME, esDeGamelistItem);

      if (fstype === FILE) {
        const rom = new Rom(filename, fstype, titleName);
        konsole.addRom(rom);
      }
    }

    for (const folderXmlNode of dbFolderXmlNodes) {
      const path = folderXmlNode.path?.at(0);
      if (!path) continue;

      const pathSegments = path.split("/");
      const dirname = pathSegments.at(-1);
      if (!dirname) continue;

      const basenameWithoutLabels = dirname.split("(").at(0)?.trim();
      if (!basenameWithoutLabels) continue;

      const game = konsole.getGame(dirname);
      if (!game) continue;

      const name = folderXmlNode.name?.at(0);

      let titleName: string;
      switch (titleNameBuildStrategy) {
        case ROM_FILENAME:
          titleName = basenameWithoutLabels;
          break;
        case ES_DE_GAMELIST_NAME:
          if (typeof name !== "undefined" && name !== dirname) titleName = name;
          else titleName = basenameWithoutLabels;
          break;
      }

      const buildEsDeGamelistEntryResult =
        buildEsDeGamelistEntryFromGamelistChildXmlNode(
          folderXmlNode,
          dbEsDeGamelistItemFields,
        );
      if (typeof buildEsDeGamelistEntryResult === "undefined") continue;

      const [, esDeGamelistItem] = buildEsDeGamelistEntryResult;
      konsole.addEsDeGamelistItem(titleName, dirname, FOLDER, esDeGamelistItem);

      const rom = new Rom(dirname, DIR, titleName);
      konsole.addRom(rom);
    }
  }
};

export default populateConsoleTitlesUsingGamelistXmlNodes;
