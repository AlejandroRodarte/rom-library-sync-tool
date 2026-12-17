import { ALL_MODE_NAMES_SET } from "../../../constants/modes/all-mode-names.constant.js";
import type { ModeName } from "../../../types/modes/mode-name.type.js";

const isModeName = (m: string): m is ModeName =>
  ALL_MODE_NAMES_SET.has(m as ModeName);

export default isModeName;
