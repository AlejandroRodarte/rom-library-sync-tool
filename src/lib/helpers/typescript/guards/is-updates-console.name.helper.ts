import { ALL_UPDATES_CONSOLE_NAMES_SET } from "../../../constants/content-targets/all-updates-console-names.constant.js";
import type { UpdatesConsoleName } from "../../../types/content-targets/updates-console-name.type.js";
import isConsoleName from "./is-console-name.helper.js";

const isUpdatesConsoleName = (s: string): s is UpdatesConsoleName =>
  isConsoleName(s) &&
  ALL_UPDATES_CONSOLE_NAMES_SET.has(s as UpdatesConsoleName);

export default isUpdatesConsoleName;
