import AppValidationError from "../../../classes/errors/app-validation-error.class.js";
import ALL_AND_NONE from "../../../constants/all-and-none.constant.js";
import { ALL, NONE } from "../../../constants/all-none-rest.constants.js";
import typeGuards from "../../typescript/guards/index.js";

const buildDeviceNamesFromRawValue = (
  rawDeviceNames: string | string[],
  validDeviceNames: ReadonlySet<string>,
): [ReadonlySet<string>, undefined] | [undefined, AppValidationError] => {
  const modeDeviceNames = new Set<string>();

  if (typeof rawDeviceNames === "string") {
    if (!typeGuards.isAllOrNone(rawDeviceNames))
      return [
        undefined,
        new AppValidationError(
          `List device names as a string accepts only two values: ${ALL_AND_NONE.join(", ")}.`,
        ),
      ];

    switch (rawDeviceNames) {
      case ALL:
        for (const validDeviceName of validDeviceNames)
          modeDeviceNames.add(validDeviceName);
        break;
      case NONE:
        break;
    }
  } else {
    const rawDeviceNamesSet: ReadonlySet<string> = new Set(rawDeviceNames);
    if (rawDeviceNamesSet.size > validDeviceNames.size)
      return [
        undefined,
        new AppValidationError(
          `You listed ${rawDeviceNamesSet.size} devices, when you only registered data for ${validDeviceNames.size} of them.`,
        ),
      ];

    for (const rawListDeviceName of rawDeviceNames)
      if (!validDeviceNames.has(rawListDeviceName))
        return [
          undefined,
          new AppValidationError(
            `You provided data for these devices: ${validDeviceNames.keys().toArray().join(", ")}. Device ${rawListDeviceName} is NOT part of this list.`,
          ),
        ];

    for (const rawDeviceName of rawDeviceNamesSet)
      modeDeviceNames.add(rawDeviceName);
  }

  return [modeDeviceNames, undefined];
};

export default buildDeviceNamesFromRawValue;
