import { GAME } from "../../constants/es-de-gamelists/es-de-gamelist-item-types.constants.js";
import buildGameLabelsAndLanguagesFromName from "../../helpers/build/games/build-game-labels-and-languages-from-name.helper.js";
import type { EsDeGamelistItemType } from "../../types/es-de-gamelists/es-de-gamelist-item-type.type.js";
import type { EsDeGamelistItem } from "../../types/es-de-gamelists/es-de-gamelist-item.type.js";
import type { GameLanguage } from "../../types/games/game-language.type.js";
import type { MediaEntry } from "../../types/media/media-entry.type.js";
import type { MediaName } from "../../types/media/media-name.type.js";
import type Dlc from "./dlc.class.js";
import type Rom from "./rom.class.js";
import type Update from "./update.class.js";

class Game {
  private _name: string;
  private _labels: Set<string>;
  private _languages: Set<GameLanguage>;

  private _mediaNames: Set<MediaName>;
  private _media: Map<MediaName, MediaEntry[]>;

  private _gameEsDeGamelistItems: Map<string, EsDeGamelistItem>;
  private _folderEsDeGamelistItems: Map<string, EsDeGamelistItem>;

  private _roms: Map<string, Rom>;
  private _selectedRoms: Map<string, Rom>;

  private _updates: Map<string, Update>;
  private _selectedUpdates: Map<string, Update>;

  private _dlcs: Map<string, Dlc>;
  private _selectedDlcs: Map<string, Dlc>;

  constructor(name: string, mediaNames: Iterable<MediaName>) {
    this._name = name;

    const { labels, languages } = buildGameLabelsAndLanguagesFromName(
      this._name,
    );
    this._labels = labels;
    this._languages = languages;

    this._mediaNames = new Set(mediaNames);
    this._media = new Map();

    this._gameEsDeGamelistItems = new Map();
    this._folderEsDeGamelistItems = new Map();

    this._roms = new Map();
    this._selectedRoms = new Map();

    this._updates = new Map();
    this._selectedUpdates = new Map();

    this._dlcs = new Map();
    this._selectedDlcs = new Map();
  }

  public get name(): string {
    return this._name;
  }

  public get roms(): ReadonlyMap<string, Rom> {
    return this._roms;
  }

  public get selectedRoms(): ReadonlyMap<string, Rom> {
    return this._selectedRoms;
  }

  public get labels(): ReadonlySet<string> {
    return this._labels;
  }

  public get languages(): ReadonlySet<GameLanguage> {
    return this._languages;
  }

  public get gamelist(): {
    game: ReadonlyMap<string, EsDeGamelistItem>;
    folder: ReadonlyMap<string, EsDeGamelistItem>;
  } {
    return {
      game: this._gameEsDeGamelistItems,
      folder: this._folderEsDeGamelistItems,
    };
  }

  public get mediaNames(): ReadonlySet<MediaName> {
    return this._mediaNames;
  }

  public get selectedUpdates(): ReadonlyMap<string, Update> {
    return this._selectedUpdates;
  }

  public get selectedDlcs(): ReadonlyMap<string, Dlc> {
    return this._selectedDlcs;
  }

  public addRom(rom: Rom, selected = true): void {
    const romExists = this._roms.has(rom.filename);
    if (romExists) return;

    const { labels, languages } = buildGameLabelsAndLanguagesFromName(
      rom.basename,
    );

    const sameLabels = labels.difference(this._labels).size === 0;
    const sameLanguages = languages.difference(this._languages).size === 0;

    if (sameLabels && sameLanguages) {
      this._roms.set(rom.filename, rom);
      if (selected) this._selectedRoms.set(rom.filename, rom);
    }
  }

  public addMedia(mediaName: MediaName, entry: MediaEntry): void {
    const entries = this._media.get(mediaName);
    if (entries) entries.push(entry);
    else this._media.set(mediaName, [entry]);
  }

  public addMediaName(mediaName: MediaName): void {
    this._mediaNames.add(mediaName);
  }

  public hasMediaName(mediaName: MediaName): boolean {
    return this._mediaNames.has(mediaName);
  }

  public addEsDeGamelistItem(
    type: EsDeGamelistItemType,
    item: EsDeGamelistItem,
  ): void {
    if (!item.path) return;
    if (type === GAME) this._gameEsDeGamelistItems.set(item.path, item);
    else this._folderEsDeGamelistItems.set(item.path, item);
  }

  public getMediaEntries(
    mediaName: MediaName,
  ): ReadonlyArray<MediaEntry> | undefined {
    return this._media.get(mediaName);
  }

  public getUpdate(updateFilename: string): Update | undefined {
    return this._updates.get(updateFilename);
  }

  public getDlc(dlcFilename: string): Dlc | undefined {
    return this._dlcs.get(dlcFilename);
  }

  public addUpdate(update: Update, selected = true): void {
    const updateExists = this._updates.has(update.filename);
    if (updateExists) return;

    this._updates.set(update.filename, update);
    if (selected) this._selectedUpdates.set(update.filename, update);
  }

  public addDlc(dlc: Dlc, selected = true): void {
    const dlcExists = this._dlcs.has(dlc.filename);
    if (dlcExists) return;

    this._dlcs.set(dlc.filename, dlc);
    if (selected) this._selectedDlcs.set(dlc.filename, dlc);
  }

  public unselectOneRom(romFilename: string): boolean {
    return this._selectedRoms.delete(romFilename);
  }

  public unselectOneUpdate(updateName: string): boolean {
    return this._selectedUpdates.delete(updateName);
  }

  public unselectOneDlc(dlcName: string): boolean {
    return this._selectedDlcs.delete(dlcName);
  }
}

export default Game;
