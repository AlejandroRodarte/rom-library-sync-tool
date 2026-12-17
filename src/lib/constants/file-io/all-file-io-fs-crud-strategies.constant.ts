import { COPY, SYMLINK } from "./file-io-fs-crud-strategies.constants.js";

const ALL_FILE_IO_FS_CRUD_STRATEGIES = [COPY, SYMLINK] as const;
export const ALL_FILE_IO_FS_CRUD_STRATEGIES_SET: ReadonlySet<
  (typeof ALL_FILE_IO_FS_CRUD_STRATEGIES)[number]
> = new Set(ALL_FILE_IO_FS_CRUD_STRATEGIES);

export default ALL_FILE_IO_FS_CRUD_STRATEGIES;
