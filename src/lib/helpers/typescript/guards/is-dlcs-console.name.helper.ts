import { ALL_DLCS_CONSOLE_NAMES_SET } from "../../../constants/content-targets/all-dlcs-console-names.constant.js";
import type { DlcsConsoleName } from "../../../types/content-targets/dlcs-console-name.type.js";
import isConsoleName from "./is-console-name.helper.js";

const isDlcsConsoleName = (s: string): s is DlcsConsoleName =>
  isConsoleName(s) && ALL_DLCS_CONSOLE_NAMES_SET.has(s as DlcsConsoleName);

export default isDlcsConsoleName;
