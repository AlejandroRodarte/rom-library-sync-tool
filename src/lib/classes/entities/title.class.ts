import type { MediaName } from "../../types/media/media-name.type.js";
import type Rom from "./rom.class.js";
import Game from "./game.class.js";
import type { EsDeGamelistItem } from "../../types/es-de-gamelists/es-de-gamelist-item.type.js";
import type { EsDeGamelistItemType } from "../../types/es-de-gamelists/es-de-gamelist-item-type.type.js";
import type { GameSpecialFlags } from "../../interfaces/games/game-special-flags.interface.js";
import buildGamesSetSpecialFlags from "../../helpers/build/games/build-games-set-special-flags.helper.js";

interface UnselectOneGameMethodOpts {
  force?: boolean;
}

type UnselectManyGamesMethodOpts = UnselectOneGameMethodOpts;
type SelectOneGameMethodOpts = UnselectOneGameMethodOpts;
type SelectManyGamesMethodOpts = UnselectOneGameMethodOpts;

class Title {
  private _name: string;
  private _mediaNames: Set<MediaName>;
  private _games: Map<string, Game>;
  private _selectedGames: Map<string, Game>;
  private _keepSelected = 1;

  constructor(name: string, mediaNames: Iterable<MediaName>) {
    this._name = name;
    this._mediaNames = new Set(mediaNames);
    this._games = new Map();
    this._selectedGames = new Map();
  }

  public get name(): string {
    return this._name;
  }

  public get games(): ReadonlyMap<string, Game> {
    return this._games;
  }

  public get selectedGames(): ReadonlyMap<string, Game> {
    return this._selectedGames;
  }

  public get selectedGamesSize(): number {
    return this._selectedGames.size;
  }

  public get gamelist(): {
    game: ReadonlyMap<string, EsDeGamelistItem>;
    folder: ReadonlyMap<string, EsDeGamelistItem>;
  } {
    const gamelist = this._games.values().reduce<{
      game: [string, EsDeGamelistItem][];
      folder: [string, EsDeGamelistItem][];
    }>(
      (pv, cv) => {
        pv.game.push(...cv.gamelist.game.entries().toArray());
        pv.folder.push(...cv.gamelist.folder.entries().toArray());
        return pv;
      },
      {
        game: [],
        folder: [],
      },
    );

    return {
      game: new Map(gamelist.game),
      folder: new Map(gamelist.folder),
    };
  }

  public getGamesSetSpecialFlags(
    from: "all" | "selected" = "selected",
  ): GameSpecialFlags {
    let games: Map<string, Game>;
    if (from === "all") games = this._games;
    else games = this._selectedGames;
    return buildGamesSetSpecialFlags(games);
  }

  public addRom(rom: Rom): void {
    const game = this._games.get(rom.basename);
    if (game) game.addRom(rom);
    else {
      const game = new Game(rom.basename, this._mediaNames);
      game.addRom(rom);
      this.addGame(game);
    }
  }

  public addEsDeGamelistItem(
    basename: string,
    type: EsDeGamelistItemType,
    item: EsDeGamelistItem,
  ): void {
    const game = this._games.get(basename);
    if (game) game.addEsDeGamelistItem(type, item);
    else {
      const game = new Game(basename, this._mediaNames);
      game.addEsDeGamelistItem(type, item);
      this.addGame(game);
    }
  }

  public addGame(game: Game, selected = true): void {
    const gameExists = this._games.has(game.name);

    if (!gameExists) {
      this._games.set(game.name, game);
      if (selected) this._selectedGames.set(game.name, game);
    }
  }

  public addMediaName(mediaName: MediaName): void {
    this._mediaNames.add(mediaName);
    for (const [, game] of this._games) game.addMediaName(mediaName);
  }

  public getGame(name: string): Game | undefined {
    return this._games.get(name);
  }

  public unselectOneGame(
    name: string,
    opts?: UnselectOneGameMethodOpts,
  ): "cant-unselect" | "game-deleted" | "game-did-not-exist" {
    const unselectOneGameMethodOpts: Required<UnselectOneGameMethodOpts> = {
      force: false,
    };

    if (opts)
      if (typeof opts.force !== "undefined")
        unselectOneGameMethodOpts.force = opts.force;

    if (!unselectOneGameMethodOpts.force && !this.canUnselect())
      return "cant-unselect";

    const gameExisted = this._selectedGames.delete(name);
    if (!gameExisted) return "game-did-not-exist";

    return "game-deleted";
  }

  public selectOneGame(
    name: string,
    opts?: SelectOneGameMethodOpts,
  ):
    | "cant-select"
    | "game-added"
    | "game-did-not-exist"
    | "game-already-selected" {
    const selectOneMethodOpts: Required<SelectOneGameMethodOpts> = {
      force: false,
    };

    if (opts)
      if (typeof opts.force !== "undefined")
        selectOneMethodOpts.force = opts.force;

    if (!selectOneMethodOpts.force && !this.canSelect()) return "cant-select";

    const gameToSelect = this.getGame(name);
    const gameExistsInMainSet = typeof gameToSelect !== "undefined";

    if (!gameExistsInMainSet) return "game-did-not-exist";

    const gameIsAlreadySelected = this._selectedGames.has(name);
    if (gameIsAlreadySelected) return "game-already-selected";

    this._selectedGames.set(name, gameToSelect);
    return "game-added";
  }

  public unselectManyGames(
    names: string[],
    opts?: UnselectManyGamesMethodOpts,
  ): void {
    const unselectManyGamesMethodOpts: Required<UnselectManyGamesMethodOpts> = {
      force: false,
    };

    if (opts)
      if (typeof opts.force !== "undefined")
        unselectManyGamesMethodOpts.force = opts.force;

    for (const name of names) {
      const result = this.unselectOneGame(name, unselectManyGamesMethodOpts);
      switch (result) {
        case "cant-unselect":
          return;
        case "game-deleted":
          if (!unselectManyGamesMethodOpts.force && !this.canUnselect()) return;
          break;
        case "game-did-not-exist":
          break;
      }
    }
  }

  public selectManyGames(
    names: string[],
    opts?: SelectManyGamesMethodOpts,
  ): void {
    const selectManyMethodOpts: Required<SelectManyGamesMethodOpts> = {
      force: false,
    };

    if (opts)
      if (typeof opts.force !== "undefined")
        selectManyMethodOpts.force = opts.force;

    for (const name of names) {
      const result = this.selectOneGame(name, selectManyMethodOpts);
      switch (result) {
        case "cant-select":
          return;
        case "game-added":
          if (!selectManyMethodOpts.force && !this.canSelect()) return;
        case "game-did-not-exist":
        case "game-already-selected":
          break;
      }
    }
  }

  public ban() {
    this._selectedGames.clear();
  }

  public canUnselect(): boolean {
    return this.selectedGamesSize > this._keepSelected;
  }

  public canSelect(): boolean {
    return this.selectedGamesSize < this._keepSelected;
  }
}

export default Title;
