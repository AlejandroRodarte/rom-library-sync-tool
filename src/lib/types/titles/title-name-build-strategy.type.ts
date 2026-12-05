import type ALL_TITLE_NAME_BUILD_STRATEGIES from "../../constants/titles/all-title-name-build-strategies.constant.js";

export type TitleNameBuildStrategy =
  (typeof ALL_TITLE_NAME_BUILD_STRATEGIES)[number];
