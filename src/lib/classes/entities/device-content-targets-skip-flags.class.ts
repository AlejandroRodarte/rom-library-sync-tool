import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";

class DeviceContentTargetsSkipFlags {
  private _global: boolean;
  private _skipFlags: Map<ContentTargetName, boolean>;

  public constructor() {
    this._global = false;
    this._skipFlags = new Map();
  }

  public get skipFlags(): ReadonlyMap<ContentTargetName, boolean> {
    return this._skipFlags;
  }

  public addSkipFlag(contentTargetName: ContentTargetName): void {
    const skipFlagExists = this._skipFlags.get(contentTargetName);
    if (typeof skipFlagExists !== "undefined") return;
    this._skipFlags.set(contentTargetName, false);
  }

  public skip(contentTargetName: ContentTargetName): void {
    const skipFlagExists = this._skipFlags.has(contentTargetName);
    if (skipFlagExists) this._skipFlags.set(contentTargetName, true);
  }

  public skipAllContentTargets(): void {
    this._global = true;
  }

  public canProcess(contentTargetName: ContentTargetName): boolean {
    const flag = this._skipFlags.get(contentTargetName);
    if (typeof flag === "undefined") return false;
    return !this._global && !flag;
  }

  public canProcessAllContentTargets(): boolean {
    return (
      !this._global && this._skipFlags.values().every((flag) => flag === false)
    );
  }

  public isDeviceBanned(): boolean {
    return (
      this._global || this._skipFlags.values().some((flag) => flag === true)
    );
  }
}

export default DeviceContentTargetsSkipFlags;
