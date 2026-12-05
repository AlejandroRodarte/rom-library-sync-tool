import ALL_TITLE_NAME_BUILD_STRATEGIES from "../../../constants/titles/all-title-name-build-strategies.constant.js";
import type { TitleNameBuildStrategy } from "../../../types/titles/title-name-build-strategy.type.js";

const isRomTitleNameBuildStrategy = (
  s: string,
): s is TitleNameBuildStrategy =>
  ALL_TITLE_NAME_BUILD_STRATEGIES.includes(s as TitleNameBuildStrategy);

export default isRomTitleNameBuildStrategy;
