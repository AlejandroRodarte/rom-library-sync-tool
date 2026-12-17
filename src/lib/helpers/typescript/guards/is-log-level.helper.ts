import { ALL_LOG_LEVELS_SET } from "../../../constants/log/all-log-levels.constant.js";
import type { LogLevel } from "../../../types/log-level.type.js";

const isLogLevel = (level: string): level is LogLevel =>
  ALL_LOG_LEVELS_SET.has(level as LogLevel);

export default isLogLevel;
