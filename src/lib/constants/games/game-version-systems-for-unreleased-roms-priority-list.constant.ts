import type { GameVersionSystem } from "../../interfaces/games/game-version-system.interface.js";
import betaVersioning from "../../objects/game-version-systems/beta-versioning.object.js";
import demoVersioning from "../../objects/game-version-systems/demo-versioning-object.js";
import protoVersioning from "../../objects/game-version-systems/proto-versioning.object.js";
import sampleVersioning from "../../objects/game-version-systems/sample-versioning.object.js";

const GAME_VERSION_SYSTEMS_FOR_UNRELEASED_GAMES_PRIORITY_LIST: GameVersionSystem[] =
  [betaVersioning, protoVersioning, demoVersioning, sampleVersioning];

export default GAME_VERSION_SYSTEMS_FOR_UNRELEASED_GAMES_PRIORITY_LIST;
