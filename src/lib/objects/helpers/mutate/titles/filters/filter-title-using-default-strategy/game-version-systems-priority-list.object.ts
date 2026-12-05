import type { GameVersionSystem } from "../../../../../../interfaces/games/game-version-system.interface.js";
import a8fVersioning from "../../../../../game-version-systems/a8f-versioning.object.js";
import carsVersioning from "../../../../../game-version-systems/cars-versioning.object.js";
import dateVersioning from "../../../../../game-version-systems/date-versioning.object.js";
import dshVersioning from "../../../../../game-version-systems/ds-h-versioning.object.js";
import fightersVersioning from "../../../../../game-version-systems/fighters-versioning.object.js";
import fjVersioning from "../../../../../game-version-systems/fj-versioning.object.js";
import fsVersioning from "../../../../../game-version-systems/fs-versioning.object.js";
import mbcVersioning from "../../../../../game-version-systems/mbc-versioning.object.js";
import ninaVersioning from "../../../../../game-version-systems/nina-versioning.object.js";
import numbersVersioning from "../../../../../game-version-systems/numbers-versioning.object.js";
import peopleVersioning from "../../../../../game-version-systems/people-versioning.object.js";
import rDotCDotVersioning from "../../../../../game-version-systems/r-dot-c-dot-versioning.object.js";
import rNumberVersioning from "../../../../../game-version-systems/r-number-versioning.object.js";
import revLetterVersioning from "../../../../../game-version-systems/rev-letter-versioning.object.js";
import revNumberVersioning from "../../../../../game-version-systems/rev-number-versioning.object.js";
import revUppercasedLetterVersioning from "../../../../../game-version-systems/rev-uppercased-letter-versioning.object.js";
import tjVersioning from "../../../../../game-version-systems/tj-versioning.object.js";
import vVersioning from "../../../../../game-version-systems/v-versioning.object.js";

const gameVersionSystemsPriorityList: GameVersionSystem[] = [
  vVersioning,
  revNumberVersioning,
  revUppercasedLetterVersioning,
  revLetterVersioning,
  rNumberVersioning,
  dateVersioning,
  fightersVersioning,
  peopleVersioning,
  carsVersioning,
  fsVersioning,
  dshVersioning,
  tjVersioning,
  a8fVersioning,
  fjVersioning,
  mbcVersioning,
  ninaVersioning,
  rDotCDotVersioning,
  numbersVersioning,
];

export default gameVersionSystemsPriorityList;
