import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../constants/content-targets/content-target-names.constants.js";
import { ALL_MEDIA_NAMES_SET } from "../../constants/media/all-media-names.constant.js";
import type { ContentTargetName } from "../../types/content-targets/content-target-name.type.js";
import type { ContentTargetPayload } from "../../types/content-targets/content-target-payload.type.js";
import type { MediaName } from "../../types/media/media-name.type.js";

export interface ConsoleContentTargetSkipFlagsLookup {
  [ROMS]: boolean;
  [MEDIA]: {
    global: boolean;
    names: Map<MediaName, boolean>;
  };
  [ES_DE_GAMELISTS]: boolean;
  [UPDATES]: boolean;
  [DLCS]: boolean;
}

class ConsoleContentTargetsSkipFlags {
  private _global: boolean;
  private _skipFlags: {
    [C in ContentTargetName]: ConsoleContentTargetSkipFlagsLookup[C];
  };

  public constructor(mediaNames: Iterable<MediaName> = ALL_MEDIA_NAMES_SET) {
    this._global = false;

    this._skipFlags = {
      [ROMS]: false,
      [MEDIA]: {
        global: false,
        names: new Map(Array.from(mediaNames).map((m) => [m, false])),
      },
      [ES_DE_GAMELISTS]: false,
      [UPDATES]: false,
      [DLCS]: false,
    };
  }

  public skipAll(): void {
    this._global = true;
    this.skip({ type: ROMS, payload: {} });
    this.skip({ type: MEDIA, payload: { mediaName: "global" } });
    this.skip({ type: ES_DE_GAMELISTS, payload: {} });
    this.skip({ type: UPDATES, payload: {} });
    this.skip({ type: DLCS, payload: {} });
  }

  public skip(
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {};
      [MEDIA]: {
        mediaName: MediaName | "global";
      };
      [ES_DE_GAMELISTS]: {};
      [UPDATES]: {};
      [DLCS]: {};
    }>,
  ): void {
    switch (contentTargetPayload.type) {
      case MEDIA: {
        switch (contentTargetPayload.payload.mediaName) {
          case "global": {
            this._skipFlags[contentTargetPayload.type].global = true;
            break;
          }
          default: {
            if (
              this._skipFlags[contentTargetPayload.type].names.has(
                contentTargetPayload.payload.mediaName,
              )
            )
              this._skipFlags[contentTargetPayload.type].names.set(
                contentTargetPayload.payload.mediaName,
                true,
              );
            break;
          }
        }
        break;
      }
      default: {
        this._skipFlags[contentTargetPayload.type] = true;
        break;
      }
    }
  }

  public canProcess(
    contentTargetPayload: ContentTargetPayload<{
      [ROMS]: {};
      [MEDIA]: {
        mediaName: MediaName | "all";
      };
      [ES_DE_GAMELISTS]: {};
      [UPDATES]: {};
      [DLCS]: {};
    }>,
  ): boolean {
    switch (contentTargetPayload.type) {
      case ROMS:
        return !this._global && !this._skipFlags[ROMS];
      case MEDIA: {
        const flags = [!this._global, !this._skipFlags[MEDIA].global];

        switch (contentTargetPayload.payload.mediaName) {
          case "all": {
            flags.push(
              ...this._skipFlags[MEDIA].names
                .values()
                .toArray()
                .map((f) => !f),
            );
            break;
          }
          default: {
            const mediaNameFlag = this._skipFlags[MEDIA].names.get(
              contentTargetPayload.payload.mediaName,
            );
            if (typeof mediaNameFlag === "undefined") return false;
            flags.push(!mediaNameFlag);
            break;
          }
        }

        return flags.every((f) => f === true);
      }
      case ES_DE_GAMELISTS:
        return !this._global && !this._skipFlags[ES_DE_GAMELISTS];
      case UPDATES:
        return !this._global && !this._skipFlags[UPDATES];
      case DLCS:
        return !this._global && !this._skipFlags[DLCS];
    }
  }

  public canProcessAll(): boolean {
    return (
      this.canProcess({ type: ROMS, payload: {} }) &&
      this.canProcess({ type: MEDIA, payload: { mediaName: "all" } }) &&
      this.canProcess({ type: ES_DE_GAMELISTS, payload: {} }) &&
      this.canProcess({ type: UPDATES, payload: {} }) &&
      this.canProcess({ type: DLCS, payload: {} })
    );
  }
}

export default ConsoleContentTargetsSkipFlags;
