import buildBasenameAndExtensionFromFilename from "../../helpers/build/fs/build-basename-and-extension-from-filename.helper.js";
import type { RomFsType } from "../../types/roms/rom-fs-type.type.js";

class Rom {
  private _filename: string;
  private _basename: string;
  private _titleName: string;
  private _filetype: string;
  private _fstype: RomFsType;
  private _existsInFilesystem = false;

  constructor(filename: string, fstype: RomFsType, titleName: string) {
    this._filename = filename;

    const { basename, extension } = buildBasenameAndExtensionFromFilename(
      this._filename,
    );
    this._basename = basename;
    this._titleName = titleName;
    this._filetype = extension === null ? "" : extension;

    this._fstype = fstype;
  }

  public get filename(): string {
    return this._filename;
  }

  public get basename(): string {
    return this._basename;
  }

  public get titleName(): string {
    return this._titleName;
  }

  public get fstype(): RomFsType {
    return this._fstype;
  }

  public get filetype(): string {
    return this._filetype;
  }

  public get existsInFilesystem(): boolean {
    return this._existsInFilesystem;
  }

  public markAsExistingInFilesystem(): void {
    this._existsInFilesystem = true;
  }
}

export default Rom;
