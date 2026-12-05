import type { GamelistChildXmlNode } from "../../../../../../interfaces/classes/devices/generic-device/xml/gamelist-child-xml-node.interface.js";
import type { EsDeGamelistItem } from "../../../../../../types/es-de-gamelists/es-de-gamelist-item.type.js";
import type { GamelistChildXmlNodeFields } from "../../../../../../types/classes/devices/generic-device/xml/gamelist-child-xml-node-fields.type.js";
import populateEsDeGamelistItemFieldsFromGamelistChildXmlNode from "../../populate/populate-es-de-gamelist-item-fields-from-gamelist-child-xml-node.helper.js";

const buildEsDeGamelistEntryFromGamelistChildXmlNode = (
  gamelistChildXmlNode: GamelistChildXmlNode,
  fields: GamelistChildXmlNodeFields[],
): [string, EsDeGamelistItem] | undefined => {
  const path = gamelistChildXmlNode.path?.at(0);
  if (!path) return undefined;

  const newEsDeGamelistItem: EsDeGamelistItem = { path };

  populateEsDeGamelistItemFieldsFromGamelistChildXmlNode(
    newEsDeGamelistItem,
    gamelistChildXmlNode,
    fields,
  );

  return [path, newEsDeGamelistItem];
};

export default buildEsDeGamelistEntryFromGamelistChildXmlNode;
