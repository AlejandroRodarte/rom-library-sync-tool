import { ALL_CONSOLE_NAMES_SET } from "../../../constants/consoles/all-console-names.constant.js";
import type { ConsoleName } from "../../../types/consoles/console-name.type.js";

const isConsoleName = (consoleName: string): consoleName is ConsoleName =>
  ALL_CONSOLE_NAMES_SET.has(consoleName as ConsoleName);

export default isConsoleName;
