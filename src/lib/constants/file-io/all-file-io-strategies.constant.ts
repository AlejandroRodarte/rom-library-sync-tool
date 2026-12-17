import { FS, SFTP } from "./file-io-strategies.constants.js";

const ALL_FILE_IO_STRATEGIES = [FS, SFTP] as const;
export const ALL_FILE_IO_STRATEGIES_SET: ReadonlySet<
  (typeof ALL_FILE_IO_STRATEGIES)[number]
> = new Set(ALL_FILE_IO_STRATEGIES);

export default ALL_FILE_IO_STRATEGIES;
