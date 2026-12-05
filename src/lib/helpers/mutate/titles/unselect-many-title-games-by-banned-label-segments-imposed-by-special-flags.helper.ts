import type Title from "../../../classes/entities/title.new.class.js";
import {
  BETA_LABEL_SEGMENT,
  DEMO_LABEL_SEGMENT,
  PROTO_LABEL_SEGMENT,
  SAMPLE_LABEL_SEGMENT,
  VIRTUAL_CONSOLE_LABEL_SEGMENT,
} from "../../../constants/games/game-label-segments.constants.js";
import type { GameSpecialFlags } from "../../../interfaces/games/game-special-flags.interface.js";
import unselectManyTitleGamesByBannedLabelSegmentsPriorityList from "./unselect-many-title-games-by-banned-label-segments-priority-list.helper.js";

const FLAG_NAME_AND_LABEL_SEGMENT_LIST: {
  flagName: keyof GameSpecialFlags;
  labelSegment: string;
}[] = [
  {
    flagName: "allGamesAreSample",
    labelSegment: SAMPLE_LABEL_SEGMENT,
  },
  {
    flagName: "allGamesAreDemo",
    labelSegment: DEMO_LABEL_SEGMENT,
  },
  {
    flagName: "allGamesAreProto",
    labelSegment: PROTO_LABEL_SEGMENT,
  },
  {
    flagName: "allGamesAreBeta",
    labelSegment: BETA_LABEL_SEGMENT,
  },
  {
    flagName: "allGamesAreForVirtualConsole",
    labelSegment: VIRTUAL_CONSOLE_LABEL_SEGMENT,
  },
];

const unselectManyTitleGamesByBannedLabelSegmentsImposedBySpecialFlags = (
  title: Title,
): void => {
  if (!title.canUnselect()) return;

  let specialFlags = title.getGamesSetSpecialFlags("selected");

  for (const { flagName, labelSegment } of FLAG_NAME_AND_LABEL_SEGMENT_LIST)
    if (!specialFlags[flagName]) {
      unselectManyTitleGamesByBannedLabelSegmentsPriorityList(title, [
        labelSegment,
      ]);
      specialFlags = title.getGamesSetSpecialFlags("selected");
    }
};

export default unselectManyTitleGamesByBannedLabelSegmentsImposedBySpecialFlags;
