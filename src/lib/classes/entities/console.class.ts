import type { ConsoleName } from "../../types/consoles/console-name.type.js";
import type { MediaName } from "../../types/media/media-name.type.js";
import ConsoleContentTargetsSkipFlags from "./console-content-targets-skip-flags.class.js";
import type Rom from "./rom.class.js";
import Game from "./game.class.js";
import Title from "./title.class.js";
import type { EsDeGamelistItemType } from "../../types/es-de-gamelists/es-de-gamelist-item-type.type.js";
import type { EsDeGamelistItem } from "../../types/es-de-gamelists/es-de-gamelist-item.type.js";
import type Update from "./update.class.js";
import type Dlc from "./dlc.class.js";

class Console {
  private _name: ConsoleName;
  private _mediaNames: Set<MediaName>;
  private _contentTargetSkipFlags: ConsoleContentTargetsSkipFlags;

  private _titles: Map<string, Title>;
  private _scrappedTitles: typeof this._titles;
  private _selectedTitles: Map<number, typeof this._titles>;

  private _games: Map<string, Game>;
  private _selectedGames: typeof this._games;

  private _roms: Map<string, Rom>;

  private _gamelist: {
    game: Map<string, EsDeGamelistItem>;
    folder: Map<string, EsDeGamelistItem>;
  };

  constructor(name: ConsoleName, mediaNames: Iterable<MediaName>) {
    this._name = name;
    this._mediaNames = new Set(mediaNames);
    this._contentTargetSkipFlags = new ConsoleContentTargetsSkipFlags();

    this._titles = new Map();
    this._scrappedTitles = new Map();
    this._selectedTitles = new Map();

    this._games = new Map();
    this._selectedGames = new Map();

    this._roms = new Map();

    this._gamelist = {
      game: new Map(),
      folder: new Map(),
    };
  }

  public get name(): ConsoleName {
    return this._name;
  }

  public get mediaNames(): ReadonlySet<MediaName> {
    return this._mediaNames;
  }

  public get contentTargetSkipFlags(): ConsoleContentTargetsSkipFlags {
    return this._contentTargetSkipFlags;
  }

  public get titles(): ReadonlyMap<string, Title> {
    return this._titles;
  }

  public get games(): ReadonlyMap<string, Game> {
    return this._games;
  }

  public get roms(): ReadonlyMap<string, Rom> {
    return this._roms;
  }

  public get scrappedTitles(): ReadonlyMap<string, Title> {
    if (this._scrappedTitles.size === 0) this._populateScrappedTitles();
    return this._scrappedTitles;
  }

  public get selectedTitles(): ReadonlyMap<number, typeof this._titles> {
    if (this._selectedTitles.size === 0) this._populateSelectedTitles();
    return this._selectedTitles;
  }

  public get selectedGames(): ReadonlyMap<string, Game> {
    if (this._selectedGames.size === 0) this._populateSelectedGames();
    return this._selectedGames;
  }

  public get duplicateTitles(): ReadonlyMap<
    number,
    ReadonlyMap<string, Title>
  > {
    const duplicates = new Map(this.selectedTitles);
    duplicates.delete(1);
    return duplicates;
  }

  public get gamelist(): {
    game: ReadonlyMap<string, EsDeGamelistItem>;
    folder: ReadonlyMap<string, EsDeGamelistItem>;
  } {
    return this._gamelist;
  }

  public addTitle(title: Title): void {
    const titleExists = this._titles.has(title.name);
    if (titleExists) return;

    this._titles.set(title.name, title);
    for (const [, game] of title.games) this.addGame(game);
  }

  public addGame(game: Game): void {
    const gameExists = this._games.has(game.name);
    if (gameExists) return;

    this._games.set(game.name, game);
    for (const [, rom] of game.roms) this.addRom(rom);
  }

  public addRom(rom: Rom): void {
    const romExists = this._roms.has(rom.filename);
    if (romExists) return;

    this._roms.set(rom.filename, rom);

    const title = this.getTitle(rom.titleName);
    const game = this.getGame(rom.basename);

    let titleGame: Game | undefined;

    if (title) {
      title.addRom(rom);
      titleGame = title.getGame(rom.basename);
    } else {
      const title = new Title(rom.titleName, this._mediaNames);
      title.addRom(rom);
      this._titles.set(title.name, title);
      titleGame = title.getGame(rom.basename);
    }

    if (game) game.addRom(rom);
    else if (titleGame) this._games.set(titleGame.name, titleGame);
  }

  public addEsDeGamelistItem(
    titleName: string,
    basename: string,
    type: EsDeGamelistItemType,
    item: EsDeGamelistItem,
  ): void {
    if (!item.path || !item.name) return;

    const esDeGamelistItemExists = this._gamelist[type].has(item.path);
    if (esDeGamelistItemExists) return;

    this._gamelist[type].set(item.path, item);

    const title = this.getTitle(titleName);
    const game = this.getGame(basename);

    let titleGame: Game | undefined;

    if (title) {
      title.addEsDeGamelistItem(basename, type, item);
      titleGame = title.getGame(basename);
    } else {
      const title = new Title(titleName, this._mediaNames);
      title.addEsDeGamelistItem(basename, type, item);
      this._titles.set(title.name, title);
      titleGame = title.getGame(basename);
    }

    if (game) game.addEsDeGamelistItem(type, item);
    else if (titleGame) this._games.set(titleGame.name, titleGame);
  }

  public addMediaName(mediaName: MediaName): void {
    this._mediaNames.add(mediaName);
  }

  public getTitle(titleName: string): Title | undefined {
    return this._titles.get(titleName);
  }

  public getGame(name: string): Game | undefined {
    return this._games.get(name);
  }

  public getRom(filename: string): Rom | undefined {
    return this._roms.get(filename);
  }

  public getEsDeGamelistItem(
    path: string,
    type: EsDeGamelistItemType,
  ): EsDeGamelistItem | undefined {
    return this._gamelist[type].get(path);
  }

  public update(): void {
    this._populateScrappedTitles();
    this._populateSelectedTitles();
    this._populateSelectedGames();
    this._updateMediaNamesUsingAllSelectedGames();
  }

  private _populateScrappedTitles(): void {
    for (const [, title] of this._titles) {
      if (title.selectedGamesSize !== 0) continue;
      this._scrappedTitles.set(title.name, title);
    }
  }

  private _populateSelectedTitles(): void {
    for (const [, title] of this._titles) {
      if (title.selectedGamesSize < 1) continue;
      const titles = this._selectedTitles.get(title.selectedGamesSize);

      if (titles) titles.set(title.name, title);
      else
        this._selectedTitles.set(
          title.selectedGamesSize,
          new Map([[title.name, title]]),
        );
    }
  }

  private _populateSelectedGames(): void {
    for (const [, selectedTitles] of this.selectedTitles)
      for (const [, selectedTitle] of selectedTitles)
        for (const [, selectedGame] of selectedTitle.selectedGames)
          this._selectedGames.set(selectedGame.name, selectedGame);
  }

  private _updateMediaNamesUsingAllSelectedGames(): void {
    for (const [, title] of this._titles)
      for (const [, selectedGame] of title.selectedGames)
        for (const mediaName of selectedGame.mediaNames)
          this._mediaNames.add(mediaName);
  }
}

export default Console;
