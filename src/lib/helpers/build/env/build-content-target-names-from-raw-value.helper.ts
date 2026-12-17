import AppValidationError from "../../../classes/errors/app-validation-error.class.js";
import ALL_AND_NONE from "../../../constants/all-and-none.constant.js";
import { ALL, NONE } from "../../../constants/all-none-rest.constants.js";
import ALL_CONTENT_TARGET_NAMES, {
  ALL_CONTENT_TARGET_NAMES_SET,
} from "../../../constants/content-targets/all-content-target-names.constant.js";
import type { ContentTargetName } from "../../../types/content-targets/content-target-name.type.js";
import typeGuards from "../../typescript/guards/index.js";

const buildContentTargetNamesFromRawValue = (
  rawContentTargetNames: string | string[],
  validContentTargetNames: ReadonlySet<ContentTargetName> = ALL_CONTENT_TARGET_NAMES_SET,
):
  | [ReadonlySet<ContentTargetName>, undefined]
  | [undefined, AppValidationError] => {
  const contentTargetNames: Set<ContentTargetName> = new Set();

  if (typeof rawContentTargetNames === "string") {
    if (!typeGuards.isAllOrNone(rawContentTargetNames))
      return [
        undefined,
        new AppValidationError(
          `When content target is provided as a single string, it can only be one of two values: ${ALL_AND_NONE.join(", ")}.`,
        ),
      ];

    switch (rawContentTargetNames) {
      case ALL:
        for (const validContentTargetName of validContentTargetNames)
          contentTargetNames.add(validContentTargetName);
        break;
      case NONE:
        break;
    }
  } else {
    if (!typeGuards.isContentTargetList(rawContentTargetNames))
      return [
        undefined,
        new AppValidationError(
          `Valid content target names are: ${ALL_CONTENT_TARGET_NAMES.join(", ")}. Your content target names list ${rawContentTargetNames} has elements that do not belong to the official list.`,
        ),
      ];

    const rawContentTargetNamesSet: ReadonlySet<ContentTargetName> = new Set(
      rawContentTargetNames,
    );

    if (!rawContentTargetNamesSet.isSubsetOf(validContentTargetNames))
      return [
        undefined,
        new AppValidationError(
          `Attempted to build a content target name list based on the following "official list": ${validContentTargetNames.keys().toArray().join(", ")}. However, the "real list" has elements that are NOT part of the official list: ${rawContentTargetNamesSet.keys().toArray().join(", ")}. Please make sure the "real list" is a subset of the "official list".`,
        ),
      ];

    for (const rawContentTargetName of rawContentTargetNamesSet)
      contentTargetNames.add(rawContentTargetName);
  }

  return [contentTargetNames, undefined];
};

export default buildContentTargetNamesFromRawValue;
