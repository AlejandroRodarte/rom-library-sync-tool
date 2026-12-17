import xml2Js from "xml2js";

import type { OpenFileForWritingError } from "../../../../extras/fs/open-file-for-writing.helper.js";
import openFileForWriting from "../../../../extras/fs/open-file-for-writing.helper.js";
import writeLine, {
  type WriteLineError,
} from "../../../../extras/fs/write-line.helper.js";
import buildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFile, {
  type BuildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFileError,
} from "../build/xml/build-es-de-gamelist-root-xml-node-children-from-gamelist-xml-file.helper.js";
import deviceEsDeGamelistItemFields from "../../../../../objects/es-de-gamelists/device-es-de-gamelist-item-fields.object.js";
import buildEsDeGamelistAlternativeEmulators from "../build/es-de-gamelists/build-es-de-gamelist-alternative-emulators.helper.js";
import buildStringWithoutFirstLine from "../../../../build/build-string-without-first-line.helper.js";
import type { WriteEsDeGamelistsDiffOperation } from "../../../../../interfaces/classes/devices/generic-device/operations/write-es-de-gamelists-diff-operation.interface.js";
import logger from "../../../../../objects/logger.object.js";
import type { EsDeGamelistItem } from "../../../../../types/es-de-gamelists/es-de-gamelist-item.type.js";
import buildEsDeGamelistEntryFromGamelistChildXmlNode from "../build/es-de-gamelists/build-es-de-gamelist-entry-from-gamelist-child-xml-node.helper.js";
import buildObject, {
  type BuildObjectError,
} from "../../../../wrappers/modules/xml2js/build-object.helper.js";
import { DIFFS, LISTS } from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";

const fsExtras = {
  writeLine,
  openFileForWriting,
};

const build = {
  stringWithoutFirstLine: buildStringWithoutFirstLine,
};

const wrappers = {
  xml2js: {
    buildObject,
  },
};

export type WriteEsDeGamelistsDiffError =
  | BuildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFileError
  | BuildObjectError
  | OpenFileForWritingError
  | WriteLineError;

const writeEsDeGamelistsDiff = async (
  op: WriteEsDeGamelistsDiffOperation,
): Promise<WriteEsDeGamelistsDiffError | undefined> => {
  const [diffFileHandle, diffFileError] = await fsExtras.openFileForWriting(
    op.paths.project[DIFFS].file,
    { overwrite: true },
  );
  if (diffFileError) return diffFileError;

  const [deviceEsDeGamelistXmlNodes, xmlBuildError] =
    await buildEsDeGamelistRootXmlNodeChildrenFromGamelistXmlFile(
      op.paths.project[LISTS].file,
    );
  if (xmlBuildError) return xmlBuildError;

  const deviceGamelist: {
    game: Map<string, EsDeGamelistItem>;
    folder: Map<string, EsDeGamelistItem>;
  } = {
    game: new Map(),
    folder: new Map(),
  };

  const deviceGameXmlNodes =
    deviceEsDeGamelistXmlNodes.gameList?.at(0)?.game || [];
  const deviceFolderXmlNodes =
    deviceEsDeGamelistXmlNodes.gameList?.at(0)?.folder || [];

  for (const gameXmlNode of deviceGameXmlNodes) {
    const path = gameXmlNode.path?.at(0);
    if (!path) continue;

    const esDeGamelistEntry = buildEsDeGamelistEntryFromGamelistChildXmlNode(
      gameXmlNode,
      deviceEsDeGamelistItemFields,
    );
    if (!esDeGamelistEntry) continue;

    const [esDeGamelistItemPath, esDeGamelistItem] = esDeGamelistEntry;
    deviceGamelist.game.set(esDeGamelistItemPath, esDeGamelistItem);
  }

  for (const folderXmlNode of deviceFolderXmlNodes) {
    const path = folderXmlNode.path?.at(0);
    if (!path) continue;

    const esDeGamelistEntry = buildEsDeGamelistEntryFromGamelistChildXmlNode(
      folderXmlNode,
      deviceEsDeGamelistItemFields,
    );
    if (!esDeGamelistEntry) continue;

    const [esDeGamelistItemPath, esDeGamelistItem] = esDeGamelistEntry;
    deviceGamelist.folder.set(esDeGamelistItemPath, esDeGamelistItem);
  }

  let gameNodesAdded = 0;
  let folderNodesAdded = 0;

  for (const [gamePath, gameEsDeGamelistItem] of op.console.gamelist.game) {
    if (deviceGamelist.game.has(gamePath)) continue;
    deviceGamelist.game.set(gamePath, gameEsDeGamelistItem);
    gameNodesAdded++;
  }

  for (const [folderPath, folderEsDeGamelistItem] of op.console.gamelist
    .folder) {
    if (deviceGamelist.folder.has(folderPath)) continue;
    deviceGamelist.folder.set(folderPath, folderEsDeGamelistItem);
    folderNodesAdded++;
  }

  logger.debug(
    `Game XML nodes to add: ${gameNodesAdded}.`,
    `Folder XML nodes to add: ${folderNodesAdded}.`,
  );

  const builder = new xml2Js.Builder({ rootName: "gameList" });

  const [deviceGamelistXml, xmlSerializationError] =
    wrappers.xml2js.buildObject(builder, {
      game: deviceGamelist.game.values().toArray(),
      folder: deviceGamelist.folder.values().toArray(),
    });

  if (xmlSerializationError) return xmlSerializationError;

  const deviceAlternativeEmulatorLabels =
    deviceEsDeGamelistXmlNodes.alternativeEmulator?.at(0)?.label || [];

  let deviceAlternativeEmulatorXml = "";
  if (deviceAlternativeEmulatorLabels.length > 0) {
    const alternativeEmulatorBuilder = new xml2Js.Builder({
      rootName: "alternativeEmulator",
    });
    deviceAlternativeEmulatorXml = alternativeEmulatorBuilder.buildObject(
      buildEsDeGamelistAlternativeEmulators(deviceAlternativeEmulatorLabels),
    );
  }

  const diffContent = `<?xml version="1.0"?>\n${deviceAlternativeEmulatorXml ? `${build.stringWithoutFirstLine(deviceAlternativeEmulatorXml)}\n` : deviceAlternativeEmulatorXml}${build.stringWithoutFirstLine(deviceGamelistXml)}\n`;

  const writeError = await fsExtras.writeLine(
    diffFileHandle,
    diffContent,
    "utf8",
  );

  if (writeError) {
    await diffFileHandle.close();
    return writeError;
  }

  await diffFileHandle.close();
};

export default writeEsDeGamelistsDiff;
