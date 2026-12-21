import buildBasenameAndExtensionFromFilename from "../../helpers/build/fs/build-basename-and-extension-from-filename.helper.js";
import type { RomFsType } from "../../types/roms/rom-fs-type.type.js";

class Update {
  private _filename: string;
  private _basename: string;
  private _filetype: string;
  private _fstype: RomFsType;

  constructor(filename: string, fstype: RomFsType) {
    this._filename = filename;

    const { basename, extension } = buildBasenameAndExtensionFromFilename(
      this._filename,
    );
    this._basename = basename;
    this._filetype = extension === null ? "" : extension;

    this._fstype = fstype;
  }

  public get filename(): string {
    return this._filename;
  }

  public get basename(): string {
    return this._basename;
  }

  public get fstype(): RomFsType {
    return this._fstype;
  }

  public get filetype(): string {
    return this._filetype;
  }
}

export default Update;
